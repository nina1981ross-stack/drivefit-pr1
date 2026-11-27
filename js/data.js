const PRODUCTS = [
  {
    "id": 1,
    "slug": "mats-toyota",
    "brand": "Toyota",
    "model": "Camry",
    "category": "salon",
    "price": 4590,
    "img": "images/products/mats-camry.jpg",
    "featured": true,
    "warranty": "12",
    "sku": "DF-MAT-CAMRY",
    "url": "product-mats-toyota.html",
    "title": {
      "ru": "Коврики EVA 3D Camry",
      "en": "EVA 3D mats for Camry"
    },
    "alt": {
      "ru": "Чёрные коврики EVA с бортами для Toyota Camry",
      "en": "Black lipped EVA mats for a Toyota Camry"
    },
    "description": {
      "ru": "Формованные коврики с бортами 2 см повторяют пол Toyota Camry XV70 и не дают воде стекать на ковролин. Комплект на салон и перемычку, крепление в штатные точки.",
      "en": "Molded mats with a 2 cm lip follow the Toyota Camry XV70 floor and keep water off the carpet. The set covers the cabin and the tunnel and uses the factory fixing points."
    },
    "material": {
      "ru": "EVA, ячейка 10 мм",
      "en": "EVA, 10 mm cells"
    },
    "fit": {
      "ru": "Toyota Camry XV70, 2018–2026",
      "en": "Toyota Camry XV70, 2018–2026"
    }
  },
  {
    "id": 2,
    "slug": "covers-rio",
    "brand": "Kia",
    "model": "Rio",
    "category": "salon",
    "price": 8900,
    "img": "images/products/covers-rio.jpg",
    "featured": true,
    "warranty": "18",
    "sku": "DF-COV-RIO",
    "url": "product-covers-rio.html",
    "title": {
      "ru": "Чехлы экокожа Rio",
      "en": "Eco-leather covers for Rio"
    },
    "alt": {
      "ru": "Чехлы из экокожи на сиденья Kia Rio",
      "en": "Eco-leather seat covers for a Kia Rio"
    },
    "description": {
      "ru": "Чехлы кроятся по лекалам Kia Rio IV: подголовники, подушка безопасности в спинке и подлокотник остаются на своих местах.",
      "en": "Covers are cut to the Kia Rio IV pattern, so the headrests, the side airbag and the armrest stay in place."
    },
    "material": {
      "ru": "Экокожа, поролон 8 мм",
      "en": "Eco-leather, 8 mm foam"
    },
    "fit": {
      "ru": "Kia Rio IV, 2017–2026",
      "en": "Kia Rio IV, 2017–2026"
    }
  },
  {
    "id": 3,
    "slug": "dashcam",
    "brand": "Universal",
    "model": "—",
    "category": "electronics",
    "price": 5490,
    "img": "images/products/dashcam.jpg",
    "featured": true,
    "warranty": "12",
    "sku": "DF-CAM-PRO",
    "url": "product-dashcam.html",
    "title": {
      "ru": "Видеорегистратор DriveCam Pro",
      "en": "DriveCam Pro dashcam"
    },
    "alt": {
      "ru": "Видеорегистратор DriveCam Pro на лобовом стекле",
      "en": "DriveCam Pro dashcam mounted on a windshield"
    },
    "description": {
      "ru": "Запись 2K, угол 140° и ночной режим. Крепление на присоске не перекрывает обзор и подходит к легковому стеклу.",
      "en": "2K recording, a 140° view and a night mode. The suction mount stays out of the driver's sightline on a passenger-car windshield."
    },
    "material": {
      "ru": "Корпус ABS, сенсор CMOS",
      "en": "ABS body, CMOS sensor"
    },
    "fit": {
      "ru": "Универсальный, питание от прикуривателя",
      "en": "Universal, 12 V socket power"
    }
  },
  {
    "id": 4,
    "slug": "trunk-creta",
    "brand": "Hyundai",
    "model": "Creta",
    "category": "trunk",
    "price": 3290,
    "img": "images/products/trunk-creta.jpg",
    "featured": true,
    "warranty": "12",
    "sku": "DF-ORG-CRETA",
    "url": "product-trunk-creta.html",
    "title": {
      "ru": "Органайзер багажника Creta",
      "en": "Creta trunk organizer"
    },
    "alt": {
      "ru": "Органайзер багажника Hyundai Creta",
      "en": "Trunk organizer for a Hyundai Creta"
    },
    "description": {
      "ru": "Жёсткое дно встаёт между колёсными арками Hyundai Creta. Три отсека и крышка на липучке удерживают мелочь при торможении.",
      "en": "The rigid base sits between the Hyundai Creta wheel arches. Three compartments and a hook-and-loop lid keep small items still when you brake."
    },
    "material": {
      "ru": "Оксфорд 600D, пластиковый каркас",
      "en": "600D oxford, plastic frame"
    },
    "fit": {
      "ru": "Hyundai Creta I и II",
      "en": "Hyundai Creta I and II"
    }
  },
  {
    "id": 5,
    "slug": "deflectors-polo",
    "brand": "Volkswagen",
    "model": "Polo",
    "category": "exterior",
    "price": 2790,
    "img": "images/products/deflectors-polo.jpg",
    "featured": true,
    "warranty": "24",
    "sku": "DF-DEF-POLO",
    "url": "product-deflectors-polo.html",
    "title": {
      "ru": "Дефлекторы окон Polo",
      "en": "Polo window deflectors"
    },
    "alt": {
      "ru": "Ветровики на двери Volkswagen Polo",
      "en": "Window deflectors on a Volkswagen Polo"
    },
    "description": {
      "ru": "Комплект из четырёх ветровиков клеится в штатный желобок Volkswagen Polo и не мешает стеклоподъёмнику.",
      "en": "A set of four visors bonds into the Volkswagen Polo window channel and does not jam the regulator."
    },
    "material": {
      "ru": "Литой акрил, 3 мм",
      "en": "Cast acrylic, 3 mm"
    },
    "fit": {
      "ru": "Volkswagen Polo VI, 2020–2026",
      "en": "Volkswagen Polo VI, 2020–2026"
    }
  },
  {
    "id": 6,
    "slug": "phone-mount",
    "brand": "Universal",
    "model": "—",
    "category": "electronics",
    "price": 1290,
    "img": "images/products/phone-mount.jpg",
    "featured": true,
    "warranty": "6",
    "sku": "DF-HOLD-MAG",
    "url": "product-phone-mount.html",
    "title": {
      "ru": "Магнитный держатель телефона",
      "en": "Magnetic phone mount"
    },
    "alt": {
      "ru": "Магнитный держатель телефона на дефлекторе",
      "en": "Magnetic phone mount clipped to an air vent"
    },
    "description": {
      "ru": "Держатель на дефлектор обдува. Магнит держит телефон до 6,7 дюйма и не закрывает кнопки на руле.",
      "en": "A vent-clip mount. The magnet holds phones up to 6.7 inches and stays clear of the steering-wheel buttons."
    },
    "material": {
      "ru": "Алюминий и магнит N52",
      "en": "Aluminium and an N52 magnet"
    },
    "fit": {
      "ru": "Универсальный, решётка дефлектора",
      "en": "Universal, air-vent grille"
    }
  },
  {
    "id": 7,
    "slug": "mats-solaris",
    "brand": "Hyundai",
    "model": "Solaris",
    "category": "salon",
    "price": 4190,
    "img": "images/products/mats-solaris.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-MAT-SOL",
    "url": "product-mats-solaris.html",
    "title": {
      "ru": "Коврики EVA Solaris",
      "en": "EVA mats for Solaris"
    },
    "alt": {
      "ru": "Коврики EVA для Hyundai Solaris",
      "en": "EVA mats for a Hyundai Solaris"
    },
    "description": {
      "ru": "Коврики с высокими бортами под Hyundai Solaris II. Крепятся штатными клипсами, водительский коврик не мешает педалям.",
      "en": "High-lip mats for the Hyundai Solaris II. They use the factory clips, and the driver's mat stays clear of the pedals."
    },
    "material": {
      "ru": "EVA, ячейка 12 мм",
      "en": "EVA, 12 mm cells"
    },
    "fit": {
      "ru": "Hyundai Solaris II, 2017–2026",
      "en": "Hyundai Solaris II, 2017–2026"
    }
  },
  {
    "id": 8,
    "slug": "protect-sportage",
    "brand": "Kia",
    "model": "Sportage",
    "category": "exterior",
    "price": 6990,
    "img": "images/products/protect-sportage.jpg",
    "featured": false,
    "warranty": "24",
    "sku": "DF-SILL-SPORT",
    "url": "product-protect-sportage.html",
    "title": {
      "ru": "Защита порогов Sportage",
      "en": "Sportage sill guards"
    },
    "alt": {
      "ru": "Накладки на пороги Kia Sportage",
      "en": "Door sill guards for a Kia Sportage"
    },
    "description": {
      "ru": "Накладки на пороги Kia Sportage закрывают лак в зоне посадки. Комплект на четыре двери, кромка из нержавеющей стали.",
      "en": "Sill plates for the Kia Sportage cover the paint where people step in. Four-door set with a stainless edge."
    },
    "material": {
      "ru": "ABS и нержавеющая сталь",
      "en": "ABS and stainless steel"
    },
    "fit": {
      "ru": "Kia Sportage QL и NQ5",
      "en": "Kia Sportage QL and NQ5"
    }
  },
  {
    "id": 9,
    "slug": "camera-camry",
    "brand": "Toyota",
    "model": "Camry",
    "category": "electronics",
    "price": 3890,
    "img": "images/products/camera-camry.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-RCAM-CAMRY",
    "url": "product-camera-camry.html",
    "title": {
      "ru": "Камера заднего вида Camry",
      "en": "Camry rear camera"
    },
    "alt": {
      "ru": "Камера заднего вида для Toyota Camry",
      "en": "Rear-view camera for a Toyota Camry"
    },
    "description": {
      "ru": "Камера встаёт в штатное место плафона Toyota Camry и отдаёт картинку на головное устройство с входом RCA.",
      "en": "The camera fits the factory lamp opening on a Toyota Camry and feeds any head unit with an RCA input."
    },
    "material": {
      "ru": "Герметичный корпус IP67",
      "en": "Sealed IP67 housing"
    },
    "fit": {
      "ru": "Toyota Camry XV70",
      "en": "Toyota Camry XV70"
    }
  },
  {
    "id": 10,
    "slug": "net-corolla",
    "brand": "Toyota",
    "model": "Corolla",
    "category": "trunk",
    "price": 1590,
    "img": "images/products/net-corolla.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-NET-COR",
    "url": "product-net-corolla.html",
    "title": {
      "ru": "Сетка в багажник Corolla",
      "en": "Corolla cargo net"
    },
    "alt": {
      "ru": "Сетка для багажника Toyota Corolla",
      "en": "Cargo net for a Toyota Corolla trunk"
    },
    "description": {
      "ru": "Эластичная сетка крепится к штатным петлям Toyota Corolla и держит пакеты при торможении.",
      "en": "An elastic net clips to the factory loops in a Toyota Corolla and holds bags when you brake."
    },
    "material": {
      "ru": "Полиэстер, металлические крюки",
      "en": "Polyester, metal hooks"
    },
    "fit": {
      "ru": "Toyota Corolla E210",
      "en": "Toyota Corolla E210"
    }
  },
  {
    "id": 11,
    "slug": "deflectors-tucson",
    "brand": "Hyundai",
    "model": "Tucson",
    "category": "exterior",
    "price": 2490,
    "img": "images/products/deflectors-tucson.jpg",
    "featured": false,
    "warranty": "24",
    "sku": "DF-DEF-TUC",
    "url": "product-deflectors-tucson.html",
    "title": {
      "ru": "Дефлекторы окон Tucson",
      "en": "Tucson window deflectors"
    },
    "alt": {
      "ru": "Дефлекторы окон Hyundai Tucson",
      "en": "Window deflectors for a Hyundai Tucson"
    },
    "description": {
      "ru": "Ветровики в цвет уплотнителя для Hyundai Tucson. Можно приоткрыть окно в дождь: вода не затекает в салон.",
      "en": "Visors matched to the Hyundai Tucson seal. A window can stay cracked in the rain without water running inside."
    },
    "material": {
      "ru": "Литой поликарбонат",
      "en": "Cast polycarbonate"
    },
    "fit": {
      "ru": "Hyundai Tucson NX4, 2021–2026",
      "en": "Hyundai Tucson NX4, 2021–2026"
    }
  },
  {
    "id": 12,
    "slug": "covers-tiguan",
    "brand": "Volkswagen",
    "model": "Tiguan",
    "category": "salon",
    "price": 9900,
    "img": "images/products/covers-tiguan.jpg",
    "featured": false,
    "warranty": "18",
    "sku": "DF-COV-TIG",
    "url": "product-covers-tiguan.html",
    "title": {
      "ru": "Чехлы экокожа Tiguan",
      "en": "Eco-leather covers for Tiguan"
    },
    "alt": {
      "ru": "Чехлы из экокожи для Volkswagen Tiguan",
      "en": "Eco-leather covers for a Volkswagen Tiguan"
    },
    "description": {
      "ru": "Чехлы на передние и задние сиденья Volkswagen Tiguan. Поясничный подпор и обогрев сидений не перекрываются.",
      "en": "Covers for the front and rear Volkswagen Tiguan seats. Lumbar support and seat heaters stay usable."
    },
    "material": {
      "ru": "Экокожа с перфорацией",
      "en": "Perforated eco-leather"
    },
    "fit": {
      "ru": "Volkswagen Tiguan II",
      "en": "Volkswagen Tiguan II"
    }
  },
  {
    "id": 13,
    "slug": "wipers-octavia",
    "brand": "Skoda",
    "model": "Octavia",
    "category": "exterior",
    "price": 1890,
    "img": "images/products/wipers-octavia.jpg",
    "featured": false,
    "warranty": "6",
    "sku": "DF-WIP-OCT",
    "url": "product-wipers-octavia.html",
    "title": {
      "ru": "Щётки стеклоочистителя Octavia",
      "en": "Octavia wiper blades"
    },
    "alt": {
      "ru": "Бескаркасные щётки для Skoda Octavia",
      "en": "Frameless wiper blades for a Skoda Octavia"
    },
    "description": {
      "ru": "Бескаркасная пара 600 и 450 мм с креплением под крючок Skoda Octavia A7 и A8. Резина не скрипит до −25 °C.",
      "en": "A frameless pair, 600 and 450 mm, with the hook mount used on Skoda Octavia A7 and A8. The rubber stays quiet down to −25 °C."
    },
    "material": {
      "ru": "Графитовая резина",
      "en": "Graphite rubber"
    },
    "fit": {
      "ru": "Skoda Octavia A7 и A8",
      "en": "Skoda Octavia A7 and A8"
    }
  },
  {
    "id": 14,
    "slug": "wheel-cover",
    "brand": "Universal",
    "model": "—",
    "category": "exterior",
    "price": 3490,
    "img": "images/products/wheel-cover.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-CAP-R16",
    "url": "product-wheel-cover.html",
    "title": {
      "ru": "Колпаки колёс R16",
      "en": "R16 wheel covers"
    },
    "alt": {
      "ru": "Комплект колпаков на стальные диски R16",
      "en": "A set of covers for 16-inch steel wheels"
    },
    "description": {
      "ru": "Комплект из четырёх колпаков на штампованные диски R16. Фиксаторы держат колпак до 130 км/ч.",
      "en": "A set of four covers for 16-inch steel wheels. The clips hold at speeds up to 130 km/h."
    },
    "material": {
      "ru": "Ударопрочный ABS",
      "en": "Impact-resistant ABS"
    },
    "fit": {
      "ru": "Универсальные, диск R16",
      "en": "Universal, 16-inch steel wheel"
    }
  },
  {
    "id": 15,
    "slug": "usb-charger",
    "brand": "Universal",
    "model": "—",
    "category": "electronics",
    "price": 990,
    "img": "images/products/usb-charger.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-USB-45",
    "url": "product-usb-charger.html",
    "title": {
      "ru": "Зарядка USB в прикуриватель",
      "en": "USB car charger"
    },
    "alt": {
      "ru": "Автомобильная USB-зарядка на два порта",
      "en": "Dual-port USB car charger"
    },
    "description": {
      "ru": "Два порта USB-A и USB-C, суммарно 45 Вт. Вставляется в штатное гнездо 12 В и не греется в закрытой нише.",
      "en": "USB-A and USB-C ports, 45 W combined. It plugs into the factory 12 V socket and stays cool in a closed cubby."
    },
    "material": {
      "ru": "Алюминиевый корпус",
      "en": "Aluminium body"
    },
    "fit": {
      "ru": "Универсальный, гнездо 12 В",
      "en": "Universal, 12 V socket"
    }
  },
  {
    "id": 16,
    "slug": "trunk-mat-duster",
    "brand": "Renault",
    "model": "Duster",
    "category": "trunk",
    "price": 2590,
    "img": "images/products/trunk-duster.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-TRUNK-DUS",
    "url": "product-trunk-mat-duster.html",
    "title": {
      "ru": "Коврик багажника Duster",
      "en": "Duster trunk mat"
    },
    "alt": {
      "ru": "Коврик багажника Renault Duster с бортами",
      "en": "Lipped trunk mat for a Renault Duster"
    },
    "description": {
      "ru": "Коврик с бортом повторяет пол багажника Renault Duster и закрывает нишу запаски, если колесо не стоит в ней.",
      "en": "A lipped mat follows the Renault Duster trunk floor and covers the spare-wheel well when the spare is not in use."
    },
    "material": {
      "ru": "ТЭП, борт 3 см",
      "en": "TPE, 3 cm lip"
    },
    "fit": {
      "ru": "Renault Duster II",
      "en": "Renault Duster II"
    }
  },
  {
    "id": 17,
    "slug": "parktronic",
    "brand": "Universal",
    "model": "—",
    "category": "electronics",
    "price": 4290,
    "img": "images/products/parktronic.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-PARK-4",
    "url": "product-parktronic.html",
    "title": {
      "ru": "Парктроник на 4 датчика",
      "en": "4-sensor parking aid"
    },
    "alt": {
      "ru": "Задний парктроник с четырьмя датчиками",
      "en": "Rear parking aid with four sensors"
    },
    "description": {
      "ru": "Задний парктроник с индикацией на зеркале. Датчики врезаются в бампер седана или кроссовера.",
      "en": "A rear parking aid with a mirror display. The sensors fit the bumper of a sedan or a crossover."
    },
    "material": {
      "ru": "Датчики 18 мм, блок в салоне",
      "en": "18 mm sensors, cabin control unit"
    },
    "fit": {
      "ru": "Универсальный, задний бампер",
      "en": "Universal, rear bumper"
    }
  },
  {
    "id": 18,
    "slug": "air-freshener",
    "brand": "Universal",
    "model": "—",
    "category": "salon",
    "price": 390,
    "img": "images/products/freshener.jpg",
    "featured": false,
    "warranty": "3",
    "sku": "DF-FRESH",
    "url": "product-air-freshener.html",
    "title": {
      "ru": "Ароматизатор в дефлектор",
      "en": "Vent air freshener"
    },
    "alt": {
      "ru": "Ароматизатор, который крепится на дефлектор",
      "en": "Air freshener that clips onto a vent"
    },
    "description": {
      "ru": "Картридж с запахом хвои крепится на ламель дефлектора. Запаса хватает примерно на шесть недель.",
      "en": "A pine cartridge clips onto a vent fin. One refill lasts about six weeks."
    },
    "material": {
      "ru": "Пластик и сменный картридж",
      "en": "Plastic clip and a refill cartridge"
    },
    "fit": {
      "ru": "Универсальный, дефлектор обдува",
      "en": "Universal, air vent"
    }
  },
  {
    "id": 19,
    "slug": "mats-rav4",
    "brand": "Toyota",
    "model": "RAV4",
    "category": "salon",
    "price": 4890,
    "img": "images/products/mats-rav4.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-MAT-RAV4",
    "url": "product-mats-rav4.html",
    "title": {
      "ru": "Коврики EVA 3D RAV4",
      "en": "EVA 3D mats for RAV4"
    },
    "alt": {
      "ru": "Коврики EVA с высокими бортами для Toyota RAV4",
      "en": "High-lip EVA mats for a Toyota RAV4"
    },
    "description": {
      "ru": "Коврики повторяют пол Toyota RAV4 XA50, включая высокий тоннель. Борт удерживает грязь с обуви, педали остаются свободными.",
      "en": "The mats follow the Toyota RAV4 XA50 floor, including the tall tunnel. The lip holds mud from shoes, and the pedals stay clear."
    },
    "material": {
      "ru": "EVA, ячейка 10 мм",
      "en": "EVA, 10 mm cells"
    },
    "fit": {
      "ru": "Toyota RAV4 XA50, 2019–2026",
      "en": "Toyota RAV4 XA50, 2019–2026"
    }
  },
  {
    "id": 20,
    "slug": "mats-rav4-rubber",
    "brand": "Toyota",
    "model": "RAV4",
    "category": "salon",
    "price": 2190,
    "img": "images/products/mats-rav4-rubber.jpg",
    "featured": false,
    "warranty": "12",
    "sku": "DF-MAT-RAV4-R",
    "url": "product-mats-rav4-rubber.html",
    "title": {
      "ru": "Резиновые коврики RAV4",
      "en": "Rubber mats for RAV4"
    },
    "alt": {
      "ru": "Чёрный резиновый коврик в ногах водителя Toyota RAV4",
      "en": "Black rubber driver mat in a Toyota RAV4"
    },
    "description": {
      "ru": "Литьевые резиновые коврики под пол Toyota RAV4 XA50. Глубокий рисунок держит воду и песок, кромка не задирается у педалей.",
      "en": "Molded rubber mats for the Toyota RAV4 XA50 floor. The deep tread holds water and sand, and the edge stays clear of the pedals."
    },
    "material": {
      "ru": "Резина, высота борта 15 мм",
      "en": "Rubber, 15 mm lip"
    },
    "fit": {
      "ru": "Toyota RAV4 XA50, 2019–2026",
      "en": "Toyota RAV4 XA50, 2019–2026"
    }
  }
];
