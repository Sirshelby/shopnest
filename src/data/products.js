// ShopNest product catalog. Prices are in kobo (₦1 = 100 kobo) and are demo prices.
// Photos load from Wikimedia Commons (see src/data/credits.js); if one fails, the app falls back
// to the illustration in public/images/products/<slug>.svg (see the #shopnest=<slug> marker).
export const products = [
  {
    "id": "943ba320-dce8-5541-8602-d15ea633d55b",
    "slug": "samsung-galaxy-s24-ultra-256gb",
    "name": "Samsung Galaxy S24 Ultra 256GB",
    "brand": "Samsung",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Samsung_Galaxy_S24_Ultra_with_retail_box%2C_front.jpg?width=640#shopnest=samsung-galaxy-s24-ultra-256gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 842
    },
    "priceKobo": 129500000,
    "compareAtPriceKobo": 145000000,
    "keywords": [
      "phone",
      "smartphone",
      "samsung",
      "android",
      "5g",
      "camera",
      "s pen"
    ],
    "description": "Samsung's top flagship with a built-in S Pen, 200MP camera and Galaxy AI features.",
    "features": [
      "6.8\" QHD+ 120Hz Dynamic AMOLED",
      "200MP main camera, 100x Space Zoom",
      "Snapdragon 8 Gen 3, 12GB RAM",
      "Built-in S Pen",
      "5,000mAh battery, 45W charging"
    ],
    "stock": 14,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "5061994b-56ca-5c21-a9bc-4e0cbdf9c84b",
    "slug": "apple-iphone-15-128gb",
    "name": "Apple iPhone 15 128GB",
    "brand": "Apple",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Apple_iPhone_15.jpg?width=640#shopnest=apple-iphone-15-128gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 1210
    },
    "priceKobo": 119000000,
    "compareAtPriceKobo": 130000000,
    "keywords": [
      "phone",
      "smartphone",
      "apple",
      "iphone",
      "ios",
      "camera"
    ],
    "description": "iPhone 15 with Dynamic Island, a 48MP main camera and USB-C.",
    "features": [
      "6.1\" Super Retina XDR display",
      "48MP main camera",
      "A16 Bionic chip",
      "USB-C charging",
      "Dynamic Island"
    ],
    "stock": 4,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "75b37b89-fdbc-5c6b-becb-377b7499df85",
    "slug": "samsung-galaxy-a55-5g-256gb",
    "name": "Samsung Galaxy A55 5G 256GB",
    "brand": "Samsung",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Samsung_Galaxy_A55_5G_2024.jpg?width=640#shopnest=samsung-galaxy-a55-5g-256gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 2034
    },
    "priceKobo": 62500000,
    "compareAtPriceKobo": 64600000,
    "keywords": [
      "phone",
      "smartphone",
      "samsung",
      "android",
      "5g",
      "mid-range"
    ],
    "description": "Premium-feel mid-ranger with a metal frame, 50MP OIS camera and 4 years of Android updates.",
    "features": [
      "6.6\" Super AMOLED 120Hz",
      "50MP OIS triple camera",
      "8GB RAM, 256GB storage",
      "IP67 water resistant",
      "5,000mAh battery"
    ],
    "stock": 25,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "a767a55d-5f14-55db-bb03-d850fce54f3d",
    "slug": "google-pixel-8-128gb",
    "name": "Google Pixel 8 128GB",
    "brand": "Google",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Google_Pixel_8_Rose_front.jpg?width=640#shopnest=google-pixel-8-128gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 356
    },
    "priceKobo": 68500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "phone",
      "smartphone",
      "google",
      "pixel",
      "android",
      "camera"
    ],
    "description": "Google's compact flagship with the best-in-class Pixel camera and 7 years of updates.",
    "features": [
      "6.2\" Actua 120Hz display",
      "50MP camera with Magic Eraser",
      "Google Tensor G3",
      "7 years of OS updates",
      "IP68"
    ],
    "stock": 9,
    "isNew": true,
    "bestseller": false
  },
  {
    "id": "70046cc3-1bd6-5849-a3e3-86138cc1ceeb",
    "slug": "tecno-camon-40-pro-5g-256gb",
    "name": "Tecno Camon 40 Pro 5G 256GB",
    "brand": "Tecno",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Tecno_Camon_40_Pro_5G.jpg?width=640#shopnest=tecno-camon-40-pro-5g-256gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 1688
    },
    "priceKobo": 45500000,
    "compareAtPriceKobo": 49999900,
    "keywords": [
      "phone",
      "smartphone",
      "tecno",
      "camon",
      "android",
      "camera",
      "5g"
    ],
    "description": "Tecno's camera-focused Camon with a 50MP OIS main camera and slim curved design.",
    "features": [
      "6.78\" 144Hz AMOLED",
      "50MP OIS main camera",
      "256GB storage, 8GB RAM",
      "5,100mAh, 45W fast charge",
      "IP68/IP69"
    ],
    "stock": 40,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "2470f69f-82e8-569d-acd9-46eaa9c91b4c",
    "slug": "tecno-pova-7-ultra-5g-256gb",
    "name": "Tecno Pova 7 Ultra 5G 256GB",
    "brand": "Tecno",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Tecno_Pova_7_Ultra_5G.jpg?width=640#shopnest=tecno-pova-7-ultra-5g-256gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 742
    },
    "priceKobo": 54500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "phone",
      "smartphone",
      "tecno",
      "pova",
      "gaming",
      "android",
      "5g"
    ],
    "description": "Gaming-ready Pova with a big battery and fast charging for long sessions.",
    "features": [
      "6.67\" 144Hz AMOLED",
      "MediaTek Dimensity 8350",
      "12GB RAM, 256GB storage",
      "6,000mAh, 70W charging",
      "Delta light interface"
    ],
    "stock": 3,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "0def5842-cdc6-5fb3-9713-1172eb30bed7",
    "slug": "tecno-spark-20-128gb",
    "name": "Tecno Spark 20 128GB",
    "brand": "Tecno",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Tecno_Spark_20.png?width=640#shopnest=tecno-spark-20-128gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.0,
      "count": 3920
    },
    "priceKobo": 16500000,
    "compareAtPriceKobo": 18500000,
    "keywords": [
      "phone",
      "smartphone",
      "tecno",
      "spark",
      "budget",
      "android",
      "student"
    ],
    "description": "Affordable everyday phone with a 50MP camera and stereo speakers.",
    "features": [
      "6.6\" 90Hz display",
      "50MP main camera",
      "8GB RAM (with extended), 128GB storage",
      "5,000mAh battery, 18W",
      "Dual stereo speakers"
    ],
    "stock": 14,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "4036bc6b-2607-5460-b769-2b7d09690c4a",
    "slug": "infinix-note-50-pro-256gb",
    "name": "Infinix Note 50 Pro 256GB",
    "brand": "Infinix",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Infinix_Note_50_Pro_4G.jpg?width=640#shopnest=infinix-note-50-pro-256gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 1420
    },
    "priceKobo": 31500000,
    "compareAtPriceKobo": 34500000,
    "keywords": [
      "phone",
      "smartphone",
      "infinix",
      "note",
      "android"
    ],
    "description": "Stylish Infinix Note with AMOLED display, 90W fast charging and wireless charging.",
    "features": [
      "6.78\" AMOLED 144Hz",
      "50MP OIS camera",
      "12GB RAM, 256GB storage",
      "5,200mAh, 90W fast charging",
      "NFC"
    ],
    "stock": 4,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "ee91295e-5875-52cf-83fb-e1434c8d3180",
    "slug": "infinix-hot-50-128gb",
    "name": "Infinix Hot 50 128GB",
    "brand": "Infinix",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Infinix_HOT_50_4G.jpg?width=640#shopnest=infinix-hot-50-128gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.0,
      "count": 2650
    },
    "priceKobo": 19900000,
    "compareAtPriceKobo": 21900000,
    "keywords": [
      "phone",
      "smartphone",
      "infinix",
      "hot",
      "budget",
      "android",
      "student"
    ],
    "description": "Slim, affordable Infinix with a smooth 120Hz screen and long battery life.",
    "features": [
      "6.78\" 120Hz display",
      "50MP camera",
      "8GB RAM, 128GB storage",
      "5,000mAh battery",
      "Ultra-slim design"
    ],
    "stock": 25,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "2e10a1ea-270a-5a14-99dc-984b7807aceb",
    "slug": "samsung-galaxy-tab-s9-128gb",
    "name": "Samsung Galaxy Tab S9 128GB",
    "brand": "Samsung",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Samsung_Galaxy_Tab_S9.png?width=640#shopnest=samsung-galaxy-tab-s9-128gb",
    "category": "Phones & Tablets",
    "rating": {
      "stars": 4.5,
      "count": 288
    },
    "priceKobo": 105000000,
    "compareAtPriceKobo": 118000000,
    "keywords": [
      "tablet",
      "samsung",
      "galaxy tab",
      "android",
      "study",
      "s pen"
    ],
    "description": "Premium Android tablet with a stunning AMOLED screen and S Pen in the box.",
    "features": [
      "11\" Dynamic AMOLED 2X",
      "Snapdragon 8 Gen 2",
      "S Pen included",
      "IP68 water resistant",
      "Quad AKG speakers"
    ],
    "stock": 9,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "dd8b01d2-07d4-5e50-9166-fee4bca1f9f6",
    "slug": "apple-macbook-air-13-m2-8gb-256gb",
    "name": "Apple MacBook Air 13\" M2, 8GB/256GB",
    "brand": "Apple",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/M2_Macbook_Air_Midnight_model_-_1.jpg?width=640#shopnest=apple-macbook-air-13-m2-8gb-256gb",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 5.0,
      "count": 512
    },
    "priceKobo": 158000000,
    "compareAtPriceKobo": 175000000,
    "keywords": [
      "laptop",
      "apple",
      "macbook",
      "mac",
      "student",
      "work"
    ],
    "description": "Super-thin, silent MacBook Air with all-day battery and the fast M2 chip.",
    "features": [
      "Apple M2 chip",
      "13.6\" Liquid Retina display",
      "8GB RAM, 256GB SSD",
      "Up to 18 hours battery",
      "MagSafe charging"
    ],
    "stock": 40,
    "isNew": true,
    "bestseller": false
  },
  {
    "id": "418ce150-e8f1-5f55-8bdd-8cca60b38995",
    "slug": "dell-xps-13-9350-core-ultra-7-16gb",
    "name": "Dell XPS 13 9350, Core Ultra 7, 16GB",
    "brand": "Dell",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Dell_XPS_13_9350.jpg?width=640#shopnest=dell-xps-13-9350-core-ultra-7-16gb",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 4.5,
      "count": 176
    },
    "priceKobo": 185000000,
    "compareAtPriceKobo": null,
    "keywords": [
      "laptop",
      "dell",
      "xps",
      "windows",
      "work",
      "premium"
    ],
    "description": "Dell's premium ultraportable with an edge-to-edge display and AI-ready processor.",
    "features": [
      "Intel Core Ultra 7",
      "16GB RAM, 512GB SSD",
      "13.4\" FHD+ InfinityEdge display",
      "Windows 11",
      "Aluminium build"
    ],
    "stock": 3,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "437c9acf-ed0d-562a-8a9f-daa0cb8eba4b",
    "slug": "lenovo-thinkpad-x1-carbon-core-i7-16gb",
    "name": "Lenovo ThinkPad X1 Carbon, Core i7, 16GB",
    "brand": "Lenovo",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/ThinkPad_X1_Carbon_gen7_%281%29.jpg?width=640#shopnest=lenovo-thinkpad-x1-carbon-core-i7-16gb",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 4.5,
      "count": 233
    },
    "priceKobo": 175000000,
    "compareAtPriceKobo": 195000000,
    "keywords": [
      "laptop",
      "lenovo",
      "thinkpad",
      "business",
      "work",
      "windows"
    ],
    "description": "Legendary business laptop: light carbon-fibre body and the best keyboard around.",
    "features": [
      "Intel Core i7",
      "16GB RAM, 512GB SSD",
      "14\" display",
      "Fingerprint reader",
      "MIL-SPEC tested"
    ],
    "stock": 14,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "a01b5d97-1130-5149-9a4e-3cbc4510d16b",
    "slug": "hp-pavilion-15-core-i5-8gb",
    "name": "HP Pavilion 15, Core i5, 8GB",
    "brand": "HP",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/HP_Pavilion_15_cs3095nr.jpg?width=640#shopnest=hp-pavilion-15-core-i5-8gb",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 4.0,
      "count": 1185
    },
    "priceKobo": 89500000,
    "compareAtPriceKobo": 97500000,
    "keywords": [
      "laptop",
      "hp",
      "pavilion",
      "student",
      "windows",
      "budget"
    ],
    "description": "A dependable everyday laptop for school, office work and streaming.",
    "features": [
      "Intel Core i5",
      "8GB RAM, 512GB SSD",
      "15.6\" Full HD display",
      "Windows 11",
      "B&O audio"
    ],
    "stock": 4,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "8e01b1b6-0090-581d-804e-c2e1839157a3",
    "slug": "logitech-mx-master-3s-wireless-mouse",
    "name": "Logitech MX Master 3S Wireless Mouse",
    "brand": "Logitech",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Logitech_MX_Master_3S_HS01.jpg?width=640#shopnest=logitech-mx-master-3s-wireless-mouse",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 5.0,
      "count": 942
    },
    "priceKobo": 16500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "mouse",
      "logitech",
      "wireless",
      "office",
      "computer"
    ],
    "description": "The ultimate productivity mouse with quiet clicks and MagSpeed scrolling.",
    "features": [
      "8K DPI any-surface sensor",
      "Quiet clicks",
      "MagSpeed electromagnetic scroll",
      "USB-C rechargeable",
      "Multi-device Bluetooth"
    ],
    "stock": 25,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "15761f1b-ee69-5a56-962d-32867f9b672f",
    "slug": "logitech-mx-keys-wireless-keyboard",
    "name": "Logitech MX Keys Wireless Keyboard",
    "brand": "Logitech",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Logitech_MX_Keys_YR0073_Wireless_Keyboard.jpg?width=640#shopnest=logitech-mx-keys-wireless-keyboard",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 4.5,
      "count": 618
    },
    "priceKobo": 17500000,
    "compareAtPriceKobo": 19500000,
    "keywords": [
      "keyboard",
      "logitech",
      "wireless",
      "office",
      "computer"
    ],
    "description": "Smart backlit keyboard with comfy spherical keys that work across 3 devices.",
    "features": [
      "Smart backlighting",
      "Spherically-dished keys",
      "Up to 3 devices",
      "USB-C rechargeable",
      "Windows & Mac layouts"
    ],
    "stock": 9,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "1b3328b3-5888-5f3d-8ff9-30d03f532b06",
    "slug": "samsung-t7-shield-portable-ssd-2tb",
    "name": "Samsung T7 Shield Portable SSD 2TB",
    "brand": "Samsung",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/SAMSUNG_PROTABLE_SSD_T7_SHIELD_4TB_FRONT_SIDE.jpg?width=640#shopnest=samsung-t7-shield-portable-ssd-2tb",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 5.0,
      "count": 498
    },
    "priceKobo": 26500000,
    "compareAtPriceKobo": 29500000,
    "keywords": [
      "ssd",
      "samsung",
      "storage",
      "backup",
      "usb",
      "hard drive"
    ],
    "description": "Rugged, rubber-armoured portable SSD with speeds up to 1,050MB/s.",
    "features": [
      "2TB capacity",
      "Up to 1,050MB/s",
      "IP65 dust & water resistant",
      "Drop resistant up to 3m",
      "USB-C"
    ],
    "stock": 40,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "4a0d9e86-ca58-5f1c-8d2e-6fb1a75c54bc",
    "slug": "sandisk-ultra-flair-128gb-usb-3-0",
    "name": "SanDisk Ultra Flair 128GB USB 3.0",
    "brand": "SanDisk",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/SanDisk_Ultra_Flair_flash_drive.jpg?width=640#shopnest=sandisk-ultra-flair-128gb-usb-3-0",
    "category": "Laptops & Computers",
    "rating": {
      "stars": 4.5,
      "count": 3120
    },
    "priceKobo": 1450000,
    "compareAtPriceKobo": null,
    "keywords": [
      "flash drive",
      "sandisk",
      "usb",
      "storage",
      "student"
    ],
    "description": "Sleek metal flash drive for assignments, music and files.",
    "features": [
      "128GB storage",
      "USB 3.0, up to 150MB/s",
      "Durable metal casing",
      "Password protection software"
    ],
    "stock": 3,
    "isNew": true,
    "bestseller": true
  },
  {
    "id": "797fdb99-4fc9-5153-bc77-985f2f07df68",
    "slug": "sony-wh-1000xm3-noise-cancelling-headphones",
    "name": "Sony WH-1000XM3 Noise Cancelling Headphones",
    "brand": "Sony",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Sony-WH-1000XM3-kabellose-Bluetooth-Noise-Cancelling-Kopfhoerer.5.jpg?width=640#shopnest=sony-wh-1000xm3-noise-cancelling-headphones",
    "category": "Audio",
    "rating": {
      "stars": 4.5,
      "count": 1388
    },
    "priceKobo": 27500000,
    "compareAtPriceKobo": 32000000,
    "keywords": [
      "headphones",
      "sony",
      "noise cancelling",
      "anc",
      "bluetooth",
      "music"
    ],
    "description": "Industry-leading noise cancelling that blocks out generator noise and traffic.",
    "features": [
      "Industry-leading ANC",
      "Up to 30 hours battery",
      "Quick charge: 10 min = 5 hours",
      "Touch controls",
      "Alexa & Google Assistant"
    ],
    "stock": 14,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "5a203140-84fd-5c63-95d6-05d8a2915fe5",
    "slug": "bose-quietcomfort-35-ii-headphones",
    "name": "Bose QuietComfort 35 II Headphones",
    "brand": "Bose",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Bose_QuietComfort_35_II_Wireless_Headphones.jpg?width=640#shopnest=bose-quietcomfort-35-ii-headphones",
    "category": "Audio",
    "rating": {
      "stars": 4.5,
      "count": 652
    },
    "priceKobo": 33000000,
    "compareAtPriceKobo": null,
    "keywords": [
      "headphones",
      "bose",
      "noise cancelling",
      "anc",
      "bluetooth"
    ],
    "description": "Famously comfortable noise-cancelling headphones for flights and long days.",
    "features": [
      "3 levels of noise cancelling",
      "Up to 20 hours battery",
      "Lightweight, plush comfort",
      "Built-in mic for calls",
      "Wired mode"
    ],
    "stock": 4,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "698d844b-7f3f-5a02-94f8-3bde825e85c7",
    "slug": "apple-airpods-pro-2nd-generation",
    "name": "Apple AirPods Pro (2nd generation)",
    "brand": "Apple",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/AirPods_Pro_%282nd_generation%29.jpg?width=640#shopnest=apple-airpods-pro-2nd-generation",
    "category": "Audio",
    "rating": {
      "stars": 5.0,
      "count": 2210
    },
    "priceKobo": 42000000,
    "compareAtPriceKobo": 46500000,
    "keywords": [
      "earbuds",
      "apple",
      "airpods",
      "noise cancelling",
      "anc",
      "iphone"
    ],
    "description": "AirPods Pro with up to 2x better noise cancelling and Adaptive Audio.",
    "features": [
      "Active noise cancelling",
      "Adaptive transparency",
      "Personalised spatial audio",
      "USB-C MagSafe case",
      "IP54"
    ],
    "stock": 25,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "f53a2219-af85-5572-b86d-10488d0b2c93",
    "slug": "samsung-galaxy-buds2-pro",
    "name": "Samsung Galaxy Buds2 Pro",
    "brand": "Samsung",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Pair_of_lavender_Samsung_Galaxy_Buds2_Pro.jpg?width=640#shopnest=samsung-galaxy-buds2-pro",
    "category": "Audio",
    "rating": {
      "stars": 4.5,
      "count": 945
    },
    "priceKobo": 18500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "earbuds",
      "samsung",
      "galaxy buds",
      "noise cancelling",
      "anc"
    ],
    "description": "Compact ANC earbuds with 24-bit Hi-Fi sound and a comfy fit.",
    "features": [
      "Intelligent ANC",
      "24-bit Hi-Fi audio",
      "360 Audio",
      "IPX7",
      "Up to 29 hours with case"
    ],
    "stock": 9,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "f38cc106-8bdd-543f-828b-2c455860c0c4",
    "slug": "jbl-flip-4-bluetooth-speaker",
    "name": "JBL Flip 4 Bluetooth Speaker",
    "brand": "JBL",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/JBL_Flip_4.jpg?width=640#shopnest=jbl-flip-4-bluetooth-speaker",
    "category": "Audio",
    "rating": {
      "stars": 4.5,
      "count": 3480
    },
    "priceKobo": 9500000,
    "compareAtPriceKobo": 11000000,
    "keywords": [
      "speaker",
      "jbl",
      "bluetooth",
      "waterproof",
      "party",
      "portable"
    ],
    "description": "Waterproof JBL speaker with big bold sound, perfect for hangouts and beach days.",
    "features": [
      "JBL signature sound",
      "IPX7 waterproof",
      "12 hours playtime",
      "JBL Connect+ for multiple speakers",
      "Speakerphone"
    ],
    "stock": 40,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "d9933249-d51c-5075-9e74-bc83ed7118fd",
    "slug": "jbl-go-portable-speaker",
    "name": "JBL Go Portable Speaker",
    "brand": "JBL",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Speaker_JBL_GO.jpg?width=640#shopnest=jbl-go-portable-speaker",
    "category": "Audio",
    "rating": {
      "stars": 4.0,
      "count": 5210
    },
    "priceKobo": 3500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "speaker",
      "jbl",
      "bluetooth",
      "mini",
      "portable",
      "budget"
    ],
    "description": "Pocket-size JBL speaker that punches above its weight.",
    "features": [
      "Ultra-compact",
      "Bluetooth streaming",
      "5 hours playtime",
      "Speakerphone",
      "Bright colours"
    ],
    "stock": 3,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "d987d6f7-b371-517b-b7a8-0f2bd1ddcef3",
    "slug": "apple-watch-gps-45mm",
    "name": "Apple Watch, GPS, 45mm",
    "brand": "Apple",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Watch.jpg?width=640#shopnest=apple-watch-gps-45mm",
    "category": "Wearables",
    "rating": {
      "stars": 4.5,
      "count": 734
    },
    "priceKobo": 59500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "smartwatch",
      "apple",
      "watch",
      "fitness",
      "health",
      "iphone"
    ],
    "description": "The smartwatch for iPhone: fitness, health, notifications and Apple Pay on your wrist.",
    "features": [
      "Always-on Retina display",
      "Heart rate & ECG",
      "Sleep tracking",
      "Water resistant 50m",
      "Works with iPhone"
    ],
    "stock": 14,
    "isNew": true,
    "bestseller": false
  },
  {
    "id": "a338b2bc-c892-5672-8126-1b996818f790",
    "slug": "samsung-galaxy-watch6-classic-47mm",
    "name": "Samsung Galaxy Watch6 Classic 47mm",
    "brand": "Samsung",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Samsung_Galaxy_Watch_6_Classic_01.jpg?width=640#shopnest=samsung-galaxy-watch6-classic-47mm",
    "category": "Wearables",
    "rating": {
      "stars": 4.5,
      "count": 512
    },
    "priceKobo": 42000000,
    "compareAtPriceKobo": 46500000,
    "keywords": [
      "smartwatch",
      "samsung",
      "galaxy watch",
      "fitness",
      "android"
    ],
    "description": "Classic watch looks with a rotating bezel, plus advanced health tracking.",
    "features": [
      "Rotating bezel",
      "1.5\" Super AMOLED",
      "Body composition & sleep coaching",
      "Wear OS",
      "Up to 40 hours battery"
    ],
    "stock": 4,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "0846419b-4dc4-5d56-9e3c-b654990aa0f4",
    "slug": "xiaomi-smart-band-7",
    "name": "Xiaomi Smart Band 7",
    "brand": "Xiaomi",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Xiaomi_Smart_Band_7.jpg?width=640#shopnest=xiaomi-smart-band-7",
    "category": "Wearables",
    "rating": {
      "stars": 4.5,
      "count": 4120
    },
    "priceKobo": 4200000,
    "compareAtPriceKobo": 4900000,
    "keywords": [
      "fitness",
      "tracker",
      "band",
      "xiaomi",
      "steps",
      "budget"
    ],
    "description": "Best-selling fitness band with a big AMOLED display and two-week battery.",
    "features": [
      "1.62\" AMOLED display",
      "110+ workout modes",
      "SpO2 & heart rate",
      "Up to 14 days battery",
      "5ATM water resistant"
    ],
    "stock": 25,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "6231d400-d901-520c-b1bf-4fb4fd68f81a",
    "slug": "meta-quest-3-128gb-vr-headset",
    "name": "Meta Quest 3 128GB VR Headset",
    "brand": "Meta",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Meta_Quest_3_-_3.jpg?width=640#shopnest=meta-quest-3-128gb-vr-headset",
    "category": "Wearables",
    "rating": {
      "stars": 4.5,
      "count": 214
    },
    "priceKobo": 95000000,
    "compareAtPriceKobo": null,
    "keywords": [
      "vr",
      "virtual reality",
      "meta",
      "quest",
      "gaming",
      "mixed reality"
    ],
    "description": "Mixed-reality headset: play games, work out and watch movies on a giant virtual screen.",
    "features": [
      "Full-colour mixed reality",
      "4K+ Infinite Display",
      "Snapdragon XR2 Gen 2",
      "Touch Plus controllers",
      "No PC needed"
    ],
    "stock": 9,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "a9529265-8337-50a3-b8e2-d0f45b405776",
    "slug": "sony-playstation-5-console-with-dualsense",
    "name": "Sony PlayStation 5 Console with DualSense",
    "brand": "Sony",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/PlayStation_5_and_DualSense.jpg?width=640#shopnest=sony-playstation-5-console-with-dualsense",
    "category": "Gaming",
    "rating": {
      "stars": 5.0,
      "count": 1288
    },
    "priceKobo": 89500000,
    "compareAtPriceKobo": 95000000,
    "keywords": [
      "console",
      "playstation",
      "ps5",
      "sony",
      "gaming",
      "4k"
    ],
    "description": "Next-gen PS5 with ultra-fast SSD loading, 4K gaming and the DualSense controller.",
    "features": [
      "4K gaming up to 120fps",
      "Ultra-high speed SSD",
      "Ray tracing",
      "DualSense controller included",
      "Disc edition"
    ],
    "stock": 40,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "5176db23-5193-55d0-98cc-78b81fee220b",
    "slug": "sony-dualsense-wireless-controller",
    "name": "Sony DualSense Wireless Controller",
    "brand": "Sony",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/DualSense_Wireless_Controller_Cobalt_Blue.jpg?width=640#shopnest=sony-dualsense-wireless-controller",
    "category": "Gaming",
    "rating": {
      "stars": 4.5,
      "count": 1544
    },
    "priceKobo": 11500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "controller",
      "dualsense",
      "ps5",
      "playstation",
      "gaming"
    ],
    "description": "Feel every game with haptic feedback and adaptive triggers.",
    "features": [
      "Haptic feedback",
      "Adaptive triggers",
      "Built-in microphone",
      "USB-C rechargeable",
      "Cobalt Blue"
    ],
    "stock": 3,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "5fce5602-d9e7-5308-9fad-b81907b883a7",
    "slug": "microsoft-xbox-series-x-1tb",
    "name": "Microsoft Xbox Series X 1TB",
    "brand": "Microsoft",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Xbox_Series_X_2.jpg?width=640#shopnest=microsoft-xbox-series-x-1tb",
    "category": "Gaming",
    "rating": {
      "stars": 4.5,
      "count": 512
    },
    "priceKobo": 105000000,
    "compareAtPriceKobo": null,
    "keywords": [
      "console",
      "xbox",
      "microsoft",
      "gaming",
      "4k",
      "game pass"
    ],
    "description": "The most powerful Xbox ever, with 4K gaming and Game Pass.",
    "features": [
      "True 4K gaming",
      "Up to 120fps",
      "1TB custom SSD",
      "Quick Resume",
      "4K Blu-ray drive"
    ],
    "stock": 14,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "7faea63b-ba72-5395-acd3-a18cbe8e45f4",
    "slug": "nintendo-switch-oled-model",
    "name": "Nintendo Switch OLED Model",
    "brand": "Nintendo",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Nintendo_Switch_OLED_model_%28white%29.jpg?width=640#shopnest=nintendo-switch-oled-model",
    "category": "Gaming",
    "rating": {
      "stars": 5.0,
      "count": 868
    },
    "priceKobo": 54500000,
    "compareAtPriceKobo": 59500000,
    "keywords": [
      "console",
      "nintendo",
      "switch",
      "handheld",
      "gaming",
      "family"
    ],
    "description": "Play at home on the TV or on the go with a vibrant 7\" OLED screen.",
    "features": [
      "7\" OLED screen",
      "Play on TV, tabletop or handheld",
      "64GB storage",
      "Wide adjustable stand",
      "Enhanced audio"
    ],
    "stock": 4,
    "isNew": true,
    "bestseller": false
  },
  {
    "id": "e2d17a78-48de-5336-9229-2dc74bf134fa",
    "slug": "asus-rog-ally-handheld-gaming-pc",
    "name": "ASUS ROG Ally Handheld Gaming PC",
    "brand": "ASUS",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/ROG_ALLY_-_2.jpg?width=640#shopnest=asus-rog-ally-handheld-gaming-pc",
    "category": "Gaming",
    "rating": {
      "stars": 4.5,
      "count": 196
    },
    "priceKobo": 95000000,
    "compareAtPriceKobo": null,
    "keywords": [
      "handheld",
      "asus",
      "rog",
      "gaming",
      "pc",
      "steam"
    ],
    "description": "A full Windows gaming PC in your hands: play your Steam and Xbox games anywhere.",
    "features": [
      "7\" 1080p 120Hz display",
      "AMD Ryzen Z1 Extreme",
      "512GB SSD",
      "Windows 11",
      "Xbox Game Pass ready"
    ],
    "stock": 25,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "86b75c71-ceba-598f-bbbc-4e2645eabe77",
    "slug": "lg-55-4k-oled-smart-tv",
    "name": "LG 55\" 4K OLED Smart TV",
    "brand": "LG",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/LG_4K_Curved_OLED_TV_%2815021278560%29.jpg?width=640#shopnest=lg-55-4k-oled-smart-tv",
    "category": "TV & Home",
    "rating": {
      "stars": 5.0,
      "count": 302
    },
    "priceKobo": 185000000,
    "compareAtPriceKobo": 210000000,
    "keywords": [
      "tv",
      "television",
      "lg",
      "oled",
      "4k",
      "smart tv",
      "netflix"
    ],
    "description": "Perfect blacks and infinite contrast: the ultimate TV for movies and football.",
    "features": [
      "55\" 4K OLED",
      "Dolby Vision & Dolby Atmos",
      "webOS with Netflix, YouTube, Showmax",
      "Magic Remote",
      "4× HDMI 2.1"
    ],
    "stock": 9,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "536c818c-e34a-5182-a19d-9d1ed5659b8e",
    "slug": "tp-link-archer-ax1500-wifi-6-router",
    "name": "TP-Link Archer AX1500 WiFi 6 Router",
    "brand": "TP-Link",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/TP-Link_AX1500_Wi-Fi_6_Router_Front.jpg?width=640#shopnest=tp-link-archer-ax1500-wifi-6-router",
    "category": "TV & Home",
    "rating": {
      "stars": 4.5,
      "count": 1102
    },
    "priceKobo": 7500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "router",
      "wifi",
      "tp-link",
      "internet",
      "network",
      "wifi 6"
    ],
    "description": "Faster, more stable WiFi 6 for streaming and video calls. Works with Starlink, MTN and fibre.",
    "features": [
      "WiFi 6, up to 1.5Gbps",
      "4 antennas for better coverage",
      "Connect more devices",
      "Easy Tether app setup",
      "Parental controls"
    ],
    "stock": 40,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "1335f4f2-9dfc-5c16-a1d7-06ab1dca4079",
    "slug": "amazon-echo-dot-5th-gen-with-clock",
    "name": "Amazon Echo Dot (5th Gen) with Clock",
    "brand": "Amazon",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Amazon_Echo_Dot_5th_Generation_With_Clock.jpg?width=640#shopnest=amazon-echo-dot-5th-gen-with-clock",
    "category": "TV & Home",
    "rating": {
      "stars": 4.5,
      "count": 648
    },
    "priceKobo": 8500000,
    "compareAtPriceKobo": 9500000,
    "keywords": [
      "smart speaker",
      "alexa",
      "amazon",
      "echo",
      "smart home",
      "clock"
    ],
    "description": "Compact Alexa smart speaker with an LED clock: music, timers and smart home control.",
    "features": [
      "Alexa voice assistant",
      "LED clock display",
      "Improved bass",
      "Smart home control",
      "Temperature sensor"
    ],
    "stock": 3,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "7cc62716-0eee-5477-bcb0-01bcfdea695d",
    "slug": "canon-eos-r50-mirrorless-camera-with-18-45mm",
    "name": "Canon EOS R50 Mirrorless Camera with 18-45mm",
    "brand": "Canon",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Canon_EOS_R50_%2852694437103%29.jpg?width=640#shopnest=canon-eos-r50-mirrorless-camera-with-18-45mm",
    "category": "Cameras",
    "rating": {
      "stars": 5.0,
      "count": 233
    },
    "priceKobo": 135000000,
    "compareAtPriceKobo": 145000000,
    "keywords": [
      "camera",
      "canon",
      "mirrorless",
      "photography",
      "4k",
      "content"
    ],
    "description": "Lightweight mirrorless camera built for creators, with 4K video and a flip screen.",
    "features": [
      "24.2MP APS-C sensor",
      "4K 30p video",
      "Vari-angle touchscreen",
      "Dual Pixel autofocus",
      "RF-S 18-45mm lens"
    ],
    "stock": 14,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "0cb84d41-7be9-5f2a-b442-6b051ed916c8",
    "slug": "gopro-hero9-black",
    "name": "GoPro HERO9 Black",
    "brand": "GoPro",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/GoPro_Hero_9_Black_-_Front_2.jpg?width=640#shopnest=gopro-hero9-black",
    "category": "Cameras",
    "rating": {
      "stars": 4.5,
      "count": 512
    },
    "priceKobo": 42000000,
    "compareAtPriceKobo": null,
    "keywords": [
      "action camera",
      "gopro",
      "4k",
      "5k",
      "waterproof",
      "video"
    ],
    "description": "Tough action camera with 5K video, front screen and HyperSmooth stabilisation.",
    "features": [
      "5K video, 20MP photos",
      "HyperSmooth 3.0",
      "Front-facing screen",
      "Waterproof to 10m",
      "Live streaming"
    ],
    "stock": 4,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "9bf7cbd2-4b16-54f9-bb85-099bafd1b778",
    "slug": "dji-mini-4-pro-drone",
    "name": "DJI Mini 4 Pro Drone",
    "brand": "DJI",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/2024_Dron_DJI_Mini_4_Pro_%2805%29.jpg?width=640#shopnest=dji-mini-4-pro-drone",
    "category": "Cameras",
    "rating": {
      "stars": 5.0,
      "count": 167
    },
    "priceKobo": 165000000,
    "compareAtPriceKobo": 178000000,
    "keywords": [
      "drone",
      "dji",
      "camera",
      "4k",
      "aerial",
      "video"
    ],
    "description": "Under-249g drone with 4K/60fps HDR video and omnidirectional obstacle sensing.",
    "features": [
      "4K/60fps HDR video",
      "Omnidirectional obstacle sensing",
      "Up to 34 min flight",
      "20km video transmission",
      "Under 249g"
    ],
    "stock": 25,
    "isNew": true,
    "bestseller": false
  },
  {
    "id": "633037bb-8f56-511a-b441-58c42157736e",
    "slug": "logitech-c922-pro-stream-webcam",
    "name": "Logitech C922 Pro Stream Webcam",
    "brand": "Logitech",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Webcam_%28Logitech_c922%29.jpg?width=640#shopnest=logitech-c922-pro-stream-webcam",
    "category": "Cameras",
    "rating": {
      "stars": 4.5,
      "count": 1033
    },
    "priceKobo": 11500000,
    "compareAtPriceKobo": null,
    "keywords": [
      "webcam",
      "logitech",
      "streaming",
      "zoom",
      "video call",
      "work"
    ],
    "description": "Full HD webcam for streaming, Zoom and Teams, with a tripod included.",
    "features": [
      "1080p 30fps / 720p 60fps",
      "Stereo mics",
      "Auto light correction",
      "Tripod included",
      "Plug and play"
    ],
    "stock": 9,
    "isNew": false,
    "bestseller": false
  },
  {
    "id": "574648ee-6142-536c-a702-859f635802e4",
    "slug": "oraimo-power-bank-20-000mah",
    "name": "Oraimo Power Bank 20,000mAh",
    "brand": "Oraimo",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Oraimo_power_bank.jpg?width=640#shopnest=oraimo-power-bank-20-000mah",
    "category": "Power & Accessories",
    "rating": {
      "stars": 4.5,
      "count": 6210
    },
    "priceKobo": 1850000,
    "compareAtPriceKobo": 2590000,
    "keywords": [
      "power bank",
      "oraimo",
      "battery",
      "nepa",
      "charger",
      "portable"
    ],
    "description": "A trusted power bank to keep your phone alive through power outages.",
    "features": [
      "20,000mAh capacity",
      "Fast charging",
      "Dual USB output",
      "LED battery indicator",
      "Charges most phones 4+ times"
    ],
    "stock": 40,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "32630141-223c-5d73-94c5-1c64f435f776",
    "slug": "anker-powercore-5000-mini-power-bank",
    "name": "Anker PowerCore 5000 Mini Power Bank",
    "brand": "Anker",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/2023_Powerbank_Anker_Powercore_5000mAh.jpg?width=640#shopnest=anker-powercore-5000-mini-power-bank",
    "category": "Power & Accessories",
    "rating": {
      "stars": 4.5,
      "count": 2480
    },
    "priceKobo": 2200000,
    "compareAtPriceKobo": null,
    "keywords": [
      "power bank",
      "anker",
      "battery",
      "mini",
      "portable"
    ],
    "description": "Lipstick-size Anker power bank for a quick top-up on the go.",
    "features": [
      "5,000mAh capacity",
      "Ultra-compact",
      "PowerIQ fast charging",
      "Anker MultiProtect safety"
    ],
    "stock": 3,
    "isNew": false,
    "bestseller": true
  },
  {
    "id": "3fe3da22-e89b-5fd9-8229-9554054277be",
    "slug": "anker-powerport-40w-5-port-usb-charger",
    "name": "Anker PowerPort 40W 5-Port USB Charger",
    "brand": "Anker",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Anker-PowerPort-40W-5-Port-USB-Ladegeraet.2.jpg?width=640#shopnest=anker-powerport-40w-5-port-usb-charger",
    "category": "Power & Accessories",
    "rating": {
      "stars": 4.5,
      "count": 1544
    },
    "priceKobo": 3800000,
    "compareAtPriceKobo": 4500000,
    "keywords": [
      "charger",
      "anker",
      "usb",
      "multi-port",
      "family"
    ],
    "description": "Charge five devices at once from one plug: perfect for families and offices.",
    "features": [
      "5 USB ports, 40W total",
      "PowerIQ smart charging",
      "Compact desktop design",
      "Overheat & surge protection"
    ],
    "stock": 14,
    "isNew": false,
    "bestseller": true
  }
];

export const categories = ["Phones & Tablets", "Laptops & Computers", "Audio", "Wearables", "Gaming", "TV & Home", "Cameras", "Power & Accessories"];
