import hashlib
import hmac
import os
import secrets
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import FileResponse, JSONResponse

from app.catalog_seed import PRODUCTS

ROOT = Path(__file__).resolve().parent.parent


def load_env_file() -> None:
    path = ROOT / ".env"
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip())


load_env_file()

DATABASE_PATH = Path(os.environ.get("DATABASE_PATH", "data/drivefit.db"))
if not DATABASE_PATH.is_absolute():
    DATABASE_PATH = ROOT / DATABASE_PATH
SECRET_KEY = os.environ.get("SECRET_KEY", "")
if not SECRET_KEY:
    raise RuntimeError("Задайте SECRET_KEY в файле .env")

PBKDF2_ROUNDS = 200_000

app = FastAPI(title="DriveFit", docs_url="/docs", redoc_url=None)


def now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def connect() -> sqlite3.Connection:
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, PBKDF2_ROUNDS)
    return f"pbkdf2_sha256${PBKDF2_ROUNDS}${salt.hex()}${digest.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        algo, rounds, salt_hex, digest_hex = stored.split("$")
        if algo != "pbkdf2_sha256":
            return False
        check = hashlib.pbkdf2_hmac(
            "sha256", password.encode("utf-8"), bytes.fromhex(salt_hex), int(rounds)
        )
        return hmac.compare_digest(check.hex(), digest_hex)
    except (ValueError, TypeError):
        return False


def init_db() -> None:
    with connect() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY,
                slug TEXT NOT NULL UNIQUE,
                brand TEXT NOT NULL,
                model TEXT NOT NULL,
                category TEXT NOT NULL,
                price INTEGER NOT NULL,
                image TEXT NOT NULL,
                featured INTEGER NOT NULL DEFAULT 0,
                warranty TEXT NOT NULL,
                sku TEXT NOT NULL,
                title_ru TEXT NOT NULL,
                title_en TEXT NOT NULL,
                alt_ru TEXT NOT NULL,
                alt_en TEXT NOT NULL,
                description_ru TEXT NOT NULL,
                description_en TEXT NOT NULL,
                material_ru TEXT NOT NULL,
                material_en TEXT NOT NULL,
                fit_ru TEXT NOT NULL,
                fit_en TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL REFERENCES users(id),
                status TEXT NOT NULL,
                total INTEGER NOT NULL,
                customer_name TEXT NOT NULL,
                phone TEXT NOT NULL,
                address TEXT NOT NULL,
                comment TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS order_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INTEGER NOT NULL REFERENCES orders(id),
                product_id INTEGER NOT NULL REFERENCES products(id),
                title_ru TEXT NOT NULL,
                title_en TEXT NOT NULL,
                qty INTEGER NOT NULL,
                price INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                body TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL REFERENCES users(id),
                created_at TEXT NOT NULL
            );
            """
        )
        conn.executemany(
            """
            INSERT INTO products (
                id, slug, brand, model, category, price, image, featured, warranty, sku,
                title_ru, title_en, alt_ru, alt_en, description_ru, description_en,
                material_ru, material_en, fit_ru, fit_en
            ) VALUES (
                :id, :slug, :brand, :model, :category, :price, :image, :featured, :warranty, :sku,
                :title_ru, :title_en, :alt_ru, :alt_en, :description_ru, :description_en,
                :material_ru, :material_en, :fit_ru, :fit_en
            )
            ON CONFLICT(id) DO UPDATE SET
                slug = excluded.slug,
                brand = excluded.brand,
                model = excluded.model,
                category = excluded.category,
                price = excluded.price,
                image = excluded.image,
                featured = excluded.featured,
                warranty = excluded.warranty,
                sku = excluded.sku,
                title_ru = excluded.title_ru,
                title_en = excluded.title_en,
                alt_ru = excluded.alt_ru,
                alt_en = excluded.alt_en,
                description_ru = excluded.description_ru,
                description_en = excluded.description_en,
                material_ru = excluded.material_ru,
                material_en = excluded.material_en,
                fit_ru = excluded.fit_ru,
                fit_en = excluded.fit_en
            """,
            PRODUCTS,
        )
        demo = conn.execute(
            "SELECT id FROM users WHERE email = ?", ("demo@drivefit.ru",)
        ).fetchone()
        if demo is None:
            conn.execute(
                "INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
                ("Демо Покупатель", "demo@drivefit.ru", hash_password("DriveFit-2026"), now()),
            )


@app.on_event("startup")
def startup() -> None:
    init_db()


def product_payload(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "slug": row["slug"],
        "brand": row["brand"],
        "model": row["model"],
        "category": row["category"],
        "price": row["price"],
        "img": row["image"],
        "featured": bool(row["featured"]),
        "warranty": row["warranty"],
        "sku": row["sku"],
        "url": f"product-{row['slug']}.html",
        "title": {"ru": row["title_ru"], "en": row["title_en"]},
        "alt": {"ru": row["alt_ru"], "en": row["alt_en"]},
        "description": {"ru": row["description_ru"], "en": row["description_en"]},
        "material": {"ru": row["material_ru"], "en": row["material_en"]},
        "fit": {"ru": row["fit_ru"], "en": row["fit_en"]},
    }


def current_user(conn: sqlite3.Connection, request: Request):
    token = request.cookies.get("drivefit_session")
    if not token:
        return None
    return conn.execute(
        """
        SELECT users.id, users.name, users.email
        FROM sessions
        JOIN users ON users.id = sessions.user_id
        WHERE sessions.token = ?
        """,
        (token,),
    ).fetchone()


def error(status: int, message: str, fields: dict | None = None) -> JSONResponse:
    return JSONResponse({"message": message, "fields": fields or {}}, status_code=status)


def clean(value, limit: int = 200) -> str:
    if value is None:
        return ""
    return str(value).strip()[:limit]


def valid_email(value: str) -> bool:
    if len(value) < 6 or len(value) > 120 or value.count("@") != 1:
        return False
    local, domain = value.split("@")
    return bool(local) and "." in domain and " " not in value


def valid_phone(value: str) -> bool:
    digits = [ch for ch in value if ch.isdigit()]
    return 10 <= len(digits) <= 15


def valid_password(value: str) -> bool:
    return (
        len(value) >= 8
        and any(ch.isalpha() for ch in value)
        and any(ch.isdigit() for ch in value)
    )


async def read_json(request: Request) -> dict:
    try:
        data = await request.json()
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def set_session(response: JSONResponse, token: str) -> JSONResponse:
    response.set_cookie(
        "drivefit_session",
        token,
        httponly=True,
        samesite="lax",
        max_age=60 * 60 * 24 * 7,
        path="/",
    )
    return response


@app.get("/api/products")
def list_products(featured: str | None = None):
    with connect() as conn:
        if featured == "1":
            rows = conn.execute(
                "SELECT * FROM products WHERE featured = 1 ORDER BY id"
            ).fetchall()
        else:
            rows = conn.execute("SELECT * FROM products ORDER BY id").fetchall()
    return [product_payload(row) for row in rows]


@app.get("/api/products/{product_id}")
def get_product(product_id: int):
    with connect() as conn:
        row = conn.execute("SELECT * FROM products WHERE id = ?", (product_id,)).fetchone()
    if row is None:
        return error(404, "not_found")
    return product_payload(row)


@app.post("/api/register")
async def register(request: Request):
    data = await read_json(request)
    name = clean(data.get("name"), 80)
    email = clean(data.get("email"), 120).lower()
    password = str(data.get("password") or "")
    fields = {}
    if len(name) < 2:
        fields["name"] = "name"
    if not valid_email(email):
        fields["email"] = "email"
    if not valid_password(password):
        fields["password"] = "password"
    if fields:
        return error(400, "validation", fields)
    with connect() as conn:
        exists = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
        if exists:
            return error(400, "validation", {"email": "taken"})
        cur = conn.execute(
            "INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
            (name, email, hash_password(password), now()),
        )
        user_id = cur.lastrowid
        token = secrets.token_urlsafe(32)
        conn.execute(
            "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
            (token, user_id, now()),
        )
    response = JSONResponse({"id": user_id, "name": name, "email": email})
    return set_session(response, token)


@app.post("/api/login")
async def login(request: Request):
    data = await read_json(request)
    email = clean(data.get("email"), 120).lower()
    password = str(data.get("password") or "")
    fields = {}
    if not valid_email(email):
        fields["email"] = "email"
    if not password:
        fields["password"] = "required"
    if fields:
        return error(400, "validation", fields)
    with connect() as conn:
        row = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
        if row is None or not verify_password(password, row["password_hash"]):
            return error(401, "credentials")
        token = secrets.token_urlsafe(32)
        conn.execute(
            "INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)",
            (token, row["id"], now()),
        )
        payload = {"id": row["id"], "name": row["name"], "email": row["email"]}
    response = JSONResponse(payload)
    return set_session(response, token)


@app.post("/api/logout")
def logout(request: Request):
    token = request.cookies.get("drivefit_session")
    if token:
        with connect() as conn:
            conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
    response = JSONResponse({"ok": True})
    response.delete_cookie("drivefit_session", path="/")
    return response


@app.get("/api/me")
def me(request: Request):
    with connect() as conn:
        user = current_user(conn, request)
    if user is None:
        return error(401, "auth")
    return {"id": user["id"], "name": user["name"], "email": user["email"]}


@app.get("/api/orders")
def my_orders(request: Request):
    with connect() as conn:
        user = current_user(conn, request)
        if user is None:
            return error(401, "auth")
        orders = conn.execute(
            """
            SELECT id, status, total, customer_name, phone, address, comment, created_at
            FROM orders WHERE user_id = ? ORDER BY id DESC
            """,
            (user["id"],),
        ).fetchall()
        result = []
        for order in orders:
            items = conn.execute(
                """
                SELECT product_id, title_ru, title_en, qty, price
                FROM order_items WHERE order_id = ?
                """,
                (order["id"],),
            ).fetchall()
            result.append(
                {
                    "id": order["id"],
                    "status": order["status"],
                    "total": order["total"],
                    "name": order["customer_name"],
                    "phone": order["phone"],
                    "address": order["address"],
                    "comment": order["comment"],
                    "created_at": order["created_at"],
                    "items": [
                        {
                            "product_id": item["product_id"],
                            "title": {"ru": item["title_ru"], "en": item["title_en"]},
                            "qty": item["qty"],
                            "price": item["price"],
                        }
                        for item in items
                    ],
                }
            )
    return result


@app.post("/api/orders")
async def create_order(request: Request):
    data = await read_json(request)
    name = clean(data.get("name"), 80)
    phone = clean(data.get("phone"), 30)
    address = clean(data.get("address"), 200)
    comment = clean(data.get("comment"), 400)
    items = data.get("items")
    fields = {}
    if len(name) < 2:
        fields["name"] = "name"
    if not valid_phone(phone):
        fields["phone"] = "phone"
    if len(address) < 6:
        fields["address"] = "address"
    if not isinstance(items, list) or not items:
        fields["items"] = "empty"
    if fields:
        return error(400, "validation", fields)

    with connect() as conn:
        user = current_user(conn, request)
        if user is None:
            return error(401, "auth")
        normalized = []
        for raw in items:
            if not isinstance(raw, dict):
                return error(400, "validation", {"items": "empty"})
            try:
                product_id = int(raw.get("id"))
                qty = int(raw.get("qty"))
            except (TypeError, ValueError):
                return error(400, "validation", {"items": "empty"})
            if qty < 1 or qty > 10:
                return error(400, "validation", {"items": "qty"})
            product = conn.execute(
                "SELECT id, price, title_ru, title_en FROM products WHERE id = ?",
                (product_id,),
            ).fetchone()
            if product is None:
                return error(400, "validation", {"items": "missing"})
            normalized.append((product, qty))
        total = sum(product["price"] * qty for product, qty in normalized)
        cur = conn.execute(
            """
            INSERT INTO orders (
                user_id, status, total, customer_name, phone, address, comment, created_at
            ) VALUES (?, 'accepted', ?, ?, ?, ?, ?, ?)
            """,
            (user["id"], total, name, phone, address, comment, now()),
        )
        order_id = cur.lastrowid
        conn.executemany(
            """
            INSERT INTO order_items (order_id, product_id, title_ru, title_en, qty, price)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            [
                (order_id, product["id"], product["title_ru"], product["title_en"], qty, product["price"])
                for product, qty in normalized
            ],
        )
    return {"id": order_id, "total": total, "status": "accepted"}


@app.post("/api/messages")
async def create_message(request: Request):
    data = await read_json(request)
    name = clean(data.get("name"), 80)
    email = clean(data.get("email"), 120)
    phone = clean(data.get("phone"), 30)
    body = clean(data.get("message"), 1000)
    consent = bool(data.get("consent"))
    fields = {}
    if len(name) < 2 or len(name) > 40:
        fields["name"] = "name"
    if not valid_email(email):
        fields["email"] = "email"
    if phone and not valid_phone(phone):
        fields["phone"] = "phone"
    if len(body) < 10 or len(body) > 500:
        fields["message"] = "short"
    if not consent:
        fields["consent"] = "consent"
    if fields:
        return error(400, "validation", fields)
    with connect() as conn:
        conn.execute(
            "INSERT INTO messages (name, email, phone, body, created_at) VALUES (?, ?, ?, ?, ?)",
            (name, email, phone, body, now()),
        )
    return {"ok": True}


@app.get("/")
def index_page():
    return FileResponse(ROOT / "index.html")


@app.get("/{asset_path:path}")
def site_file(asset_path: str):
    if asset_path.startswith("api/") or ".." in asset_path.replace("\\", "/"):
        return error(404, "not_found")
    path = (ROOT / asset_path).resolve()
    if not str(path).startswith(str(ROOT.resolve())):
        return error(404, "not_found")
    if path.is_file() and path.suffix.lower() in {".html", ".css", ".js", ".svg", ".jpg", ".jpeg", ".png", ".webp", ".ico"}:
        return FileResponse(path)
    return FileResponse(ROOT / "404.html", status_code=404)
