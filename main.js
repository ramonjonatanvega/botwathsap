const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const { GoogleGenAI } = require("@google/genai");
const fs = require('fs');
const path = require('path');
require("dotenv").config();

// --- PERSISTENCIA DE NOMBRES ---
const DATA_FILE = path.join(__dirname, 'usuarios.json');
function cargarUsuarios() {
  if (fs.existsSync(DATA_FILE)) {
    try { return new Map(JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))); } 
    catch (e) { return new Map(); }
  }
  return new Map();
}
function guardarUsuarios() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(Array.from(userNames.entries())));
}
const userNames = cargarUsuarios();
// -------------------------------

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const PRECIOS_PANTALLAS = {
  "iphone 4s": { marca: "Apple", calidad: "OEM", precio: 40 },
  "iphone 5c": { marca: "Apple", calidad: "OEM", precio: 45 },
  "iphone 5s": { marca: "Apple", calidad: "OEM", precio: 45 },
  "iphone 6": { marca: "Apple", calidad: "OEM", precio: 50 },
  "iphone 6 plus": { marca: "Apple", calidad: "OEM", precio: 51 },
  "iphone 6s": { marca: "Apple", calidad: "OEM", precio: 52 },
  "iphone 6s plus": { marca: "Apple", calidad: "OEM", precio: 53 },
  "iphone 7": { marca: "Apple", calidad: "OEM", precio: 53 },
  "iphone 7 plus": { marca: "Apple", calidad: "OEM", precio: 55 },
  "iphone 8": { marca: "Apple", calidad: "OEM", precio: 55 },
  "iphone 8 plus": { marca: "Apple", calidad: "OEM", precio: 57 },
  "iphone x": { marca: "Apple", calidad: "OLED", precio: 65 },
  "iphone xr": { marca: "Apple", calidad: "INCELL", precio: 60 },
  "iphone xs": { marca: "Apple", calidad: "OLED", precio: 67 },
  "iphone xs max": { marca: "Apple", calidad: "OLED", precio: 73 },
  "iphone se 2020": { marca: "Apple", calidad: "INCELL", precio: 55 },
  "iphone se 2022": { marca: "Apple", calidad: "INCELL", precio: 60 },
  "iphone 11": { marca: "Apple", calidad: "INCELL", precio: 60 },
  "iphone 11 pro": { marca: "Apple", calidad: "OLED", precio: 75 },
  "iphone 11 pro max": { marca: "Apple", calidad: "OLED", precio: 80 },
  "iphone 12": { marca: "Apple", calidad: "INCELL", precio: 70 },
  "iphone 12 mini": { marca: "Apple", calidad: "INCELL", precio: 69 },
  "iphone 12 pro": { marca: "Apple", calidad: "OLED", precio: 77 },
  "iphone 12 pro max": { marca: "Apple", calidad: "OLED", precio: 85 },
  "iphone 13": { marca: "Apple", calidad: "INCELL", precio: 80 },
  "iphone 13 mini": { marca: "Apple", calidad: "INCELL", precio: 78 },
  "iphone 13 pro": { marca: "Apple", calidad: "OLED", precio: 90 },
  "iphone 13 pro max": { marca: "Apple", calidad: "OLED", precio: 100 },
  "iphone 14": { marca: "Apple", calidad: "INCELL", precio: 90 },
  "iphone 14 plus": { marca: "Apple", calidad: "INCELL", precio: 95 },
  "iphone 14 pro": { marca: "Apple", calidad: "OLED", precio: 110 },
  "iphone 14 pro max": { marca: "Apple", calidad: "OLED", precio: 120 },
  "iphone 15": { marca: "Apple", calidad: "INCELL", precio: 105 },
  "iphone 15 plus": { marca: "Apple", calidad: "INCELL", precio: 110 },
  "iphone 15 pro": { marca: "Apple", calidad: "OEM", precio: 130 },
  "samsung a01": { marca: "Samsung", calidad: "TFT", precio: 48 },
  "samsung a02": { marca: "Samsung", calidad: "TFT", precio: 49 },
  "samsung a03": { marca: "Samsung", calidad: "TFT", precio: 50 },
  "samsung a04": { marca: "Samsung", calidad: "TFT", precio: 52 },
  "samsung a05": { marca: "Samsung", calidad: "TFT", precio: 54 },
  "samsung a10": { marca: "Samsung", calidad: "TFT", precio: 50 },
  "samsung galaxy a10": { marca: "Samsung", calidad: "TFT", precio: 50 },
  "samsung a10s": { marca: "Samsung", calidad: "TFT", precio: 50 },
  "samsung a11": { marca: "Samsung", calidad: "TFT", precio: 51 },
  "samsung galaxy a11": { marca: "Samsung", calidad: "TFT", precio: 51 },
  "samsung a12": { marca: "Samsung", calidad: "TFT", precio: 53 },
  "samsung galaxy a12": { marca: "Samsung", calidad: "TFT", precio: 53 },
  "samsung a13": { marca: "Samsung", calidad: "TFT", precio: 53 },
  "samsung galaxy a13": { marca: "Samsung", calidad: "TFT", precio: 53 },
  "samsung a14": { marca: "Samsung", calidad: "TFT", precio: 55 },
  "samsung galaxy a14": { marca: "Samsung", calidad: "TFT", precio: 55 },
  "samsung a20": { marca: "Samsung", calidad: "TFT", precio: 53 },
  "samsung galaxy a20": { marca: "Samsung", calidad: "TFT", precio: 53 },
  "samsung a20e": { marca: "Samsung", calidad: "TFT", precio: 52 },
  "samsung a21s": { marca: "Samsung", calidad: "TFT", precio: 55 },
  "samsung galaxy a21s": { marca: "Samsung", calidad: "TFT", precio: 55 },
  "samsung a22": { marca: "Samsung", calidad: "TFT", precio: 57 },
  "samsung galaxy a22": { marca: "Samsung", calidad: "TFT", precio: 57 },
  "samsung a23": { marca: "Samsung", calidad: "TFT", precio: 59 },
  "samsung galaxy a23": { marca: "Samsung", calidad: "TFT", precio: 59 },
  "samsung a24": { marca: "Samsung", calidad: "TFT", precio: 61 },
  "samsung galaxy a24": { marca: "Samsung", calidad: "TFT", precio: 61 },
  "samsung a30": { marca: "Samsung", calidad: "TFT", precio: 55 },
  "samsung galaxy a30": { marca: "Samsung", calidad: "TFT", precio: 55 },
  "samsung a30s": { marca: "Samsung", calidad: "TFT", precio: 55 },
  "samsung a31": { marca: "Samsung", calidad: "TFT", precio: 57 },
  "samsung galaxy a31": { marca: "Samsung", calidad: "TFT", precio: 57 },
  "samsung a32": { marca: "Samsung", calidad: "TFT", precio: 59 },
  "samsung galaxy a32": { marca: "Samsung", calidad: "TFT", precio: 59 },
  "samsung a33": { marca: "Samsung", calidad: "AMOLED", precio: 61 },
  "samsung galaxy a33": { marca: "Samsung", calidad: "AMOLED", precio: 61 },
  "samsung a34": { marca: "Samsung", calidad: "AMOLED", precio: 65 },
  "samsung galaxy a34": { marca: "Samsung", calidad: "AMOLED", precio: 65 },
  "samsung a35": { marca: "Samsung", calidad: "AMOLED", precio: 69 },
  "samsung galaxy a35": { marca: "Samsung", calidad: "AMOLED", precio: 69 },
  "samsung a40": { marca: "Samsung", calidad: "TFT", precio: 57 },
  "samsung a50": { marca: "Samsung", calidad: "TFT", precio: 57 },
  "samsung galaxy a50": { marca: "Samsung", calidad: "TFT", precio: 57 },
  "samsung a51": { marca: "Samsung", calidad: "AMOLED", precio: 59 },
  "samsung galaxy a51": { marca: "Samsung", calidad: "AMOLED", precio: 59 },
  "samsung a52": { marca: "Samsung", calidad: "AMOLED", precio: 63 },
  "samsung galaxy a52": { marca: "Samsung", calidad: "AMOLED", precio: 63 },
  "samsung a53": { marca: "Samsung", calidad: "AMOLED", precio: 65 },
  "samsung galaxy a53": { marca: "Samsung", calidad: "AMOLED", precio: 65 },
  "samsung a54": { marca: "Samsung", calidad: "AMOLED", precio: 69 },
  "samsung galaxy a54": { marca: "Samsung", calidad: "AMOLED", precio: 69 },
  "samsung a70": { marca: "Samsung", calidad: "AMOLED", precio: 70 },
  "samsung s8": { marca: "Samsung", calidad: "OLED", precio: 75 },
  "samsung s9": { marca: "Samsung", calidad: "OLED", precio: 80 },
  "samsung s10": { marca: "Samsung", calidad: "OLED", precio: 90 },
  "samsung s20": { marca: "Samsung", calidad: "OLED", precio: 90 },
  "samsung galaxy s20": { marca: "Samsung", calidad: "OLED", precio: 90 },
  "samsung galaxy s20 fe": { marca: "Samsung", calidad: "OLED", precio: 80 },
  "samsung s21": { marca: "Samsung", calidad: "OLED", precio: 95 },
  "samsung galaxy s21": { marca: "Samsung", calidad: "OLED", precio: 95 },
  "samsung galaxy s21 fe": { marca: "Samsung", calidad: "OLED", precio: 85 },
  "samsung s22": { marca: "Samsung", calidad: "OLED", precio: 100 },
  "samsung galaxy s22": { marca: "Samsung", calidad: "OLED", precio: 100 },
  "samsung s23": { marca: "Samsung", calidad: "OLED", precio: 110 },
  "samsung galaxy s23": { marca: "Samsung", calidad: "OLED", precio: 110 },
  "samsung s24": { marca: "Samsung", calidad: "OEM", precio: 125 },
  "samsung galaxy s24": { marca: "Samsung", calidad: "OEM", precio: 125 },
  "samsung note 8": { marca: "Samsung", calidad: "OLED", precio: 80 },
  "samsung note 9": { marca: "Samsung", calidad: "OLED", precio: 85 },
  "samsung note 10": { marca: "Samsung", calidad: "OLED", precio: 95 },
  "samsung note 20": { marca: "Samsung", calidad: "OLED", precio: 110 },
  "xiaomi redmi 7": { marca: "Xiaomi", calidad: "TFT", precio: 48 },
  "xiaomi redmi 8": { marca: "Xiaomi", calidad: "TFT", precio: 49 },
  "xiaomi redmi 9": { marca: "Xiaomi", calidad: "INCELL", precio: 50 },
  "xiaomi redmi 10": { marca: "Xiaomi", calidad: "INCELL", precio: 53 },
  "xiaomi redmi 12": { marca: "Xiaomi", calidad: "INCELL", precio: 57 },
  "xiaomi redmi 13": { marca: "Xiaomi", calidad: "INCELL", precio: 60 },
  "xiaomi note 10": { marca: "Xiaomi", calidad: "INCELL", precio: 57 },
  "xiaomi note 11": { marca: "Xiaomi", calidad: "INCELL", precio: 60 },
  "xiaomi note 12": { marca: "Xiaomi", calidad: "AMOLED", precio: 63 },
  "xiaomi note 13": { marca: "Xiaomi", calidad: "AMOLED", precio: 70 },
  "xiaomi mi 8": { marca: "Xiaomi", calidad: "OLED", precio: 60 },
  "xiaomi mi 9": { marca: "Xiaomi", calidad: "OLED", precio: 65 },
  "xiaomi mi 10": { marca: "Xiaomi", calidad: "OLED", precio: 75 },
  "xiaomi mi 11": { marca: "Xiaomi", calidad: "OLED", precio: 85 },
  "xiaomi mi 12": { marca: "Xiaomi", calidad: "AMOLED", precio: 95 },
  "redmi 7": { marca: "Xiaomi", calidad: "TFT", precio: 48 },
  "redmi 8": { marca: "Xiaomi", calidad: "TFT", precio: 49 },
  "redmi 9a": { marca: "Xiaomi", calidad: "TFT", precio: 47 },
  "redmi 10a": { marca: "Xiaomi", calidad: "TFT", precio: 48 },
  "redmi 11": { marca: "Xiaomi", calidad: "INCELL", precio: 55 },
  "poco x3": { marca: "POCO", calidad: "INCELL", precio: 57 },
  "poco x4": { marca: "POCO", calidad: "AMOLED", precio: 63 },
  "poco f3": { marca: "POCO", calidad: "OLED", precio: 63 },
  "poco f4": { marca: "POCO", calidad: "OLED", precio: 68 },
  "poco f5": { marca: "POCO", calidad: "AMOLED", precio: 75 },
  "poco x5": { marca: "POCO", calidad: "AMOLED", precio: 70 },
  "poco x5 pro": { marca: "POCO", calidad: "AMOLED", precio: 78 },
  "huawei p20": { marca: "Huawei", calidad: "OLED", precio: 65 },
  "huawei p20 pro": { marca: "Huawei", calidad: "OLED", precio: 75 },
  "huawei p30 lite": { marca: "Huawei", calidad: "TFT", precio: 53 },
  "huawei p30": { marca: "Huawei", calidad: "OLED", precio: 70 },
  "huawei p30 pro": { marca: "Huawei", calidad: "OLED", precio: 80 },
  "huawei p40": { marca: "Huawei", calidad: "OLED", precio: 85 },
  "huawei p40 pro": { marca: "Huawei", calidad: "OLED", precio: 95 },
  "huawei p50": { marca: "Huawei", calidad: "OLED", precio: 100 },
  "huawei p50 pro": { marca: "Huawei", calidad: "OLED", precio: 110 },
  "huawei p60": { marca: "Huawei", calidad: "OLED", precio: 120 },
  "huawei mate 20": { marca: "Huawei", calidad: "OLED", precio: 75 },
  "huawei mate 30": { marca: "Huawei", calidad: "OLED", precio: 85 },
  "huawei mate 40": { marca: "Huawei", calidad: "OLED", precio: 95 },
  "huawei mate 50": { marca: "Huawei", calidad: "OLED", precio: 110 },
  "honor 10": { marca: "Honor", calidad: "OLED", precio: 65 },
  "honor 20": { marca: "Honor", calidad: "OLED", precio: 75 },
  "honor 30": { marca: "Honor", calidad: "OLED", precio: 85 },
  "honor 50": { marca: "Honor", calidad: "OLED", precio: 90 },
  "honor 60": { marca: "Honor", calidad: "OLED", precio: 95 },
  "honor 70": { marca: "Honor", calidad: "OLED", precio: 95 },
  "honor 90": { marca: "Honor", calidad: "OLED", precio: 95 },
  "honor magic 5": { marca: "Honor", calidad: "OEM", precio: 120 },
  "oppo a15": { marca: "Oppo", calidad: "TFT", precio: 50 },
  "oppo a16": { marca: "Oppo", calidad: "TFT", precio: 52 },
  "oppo a17": { marca: "Oppo", calidad: "TFT", precio: 53 },
  "oppo a54": { marca: "Oppo", calidad: "TFT", precio: 55 },
  "oppo a74": { marca: "Oppo", calidad: "TFT", precio: 58 },
  "oppo a94": { marca: "Oppo", calidad: "OLED", precio: 65 },
  "oppo reno 6": { marca: "Oppo", calidad: "AMOLED", precio: 70 },
  "oppo reno 7": { marca: "Oppo", calidad: "AMOLED", precio: 75 },
  "oppo reno 8": { marca: "Oppo", calidad: "AMOLED", precio: 80 },
  "oppo reno 10": { marca: "Oppo", calidad: "AMOLED", precio: 95 },
  "realme c11": { marca: "Realme", calidad: "TFT", precio: 48 },
  "realme c21": { marca: "Realme", calidad: "TFT", precio: 50 },
  "realme c25": { marca: "Realme", calidad: "TFT", precio: 52 },
  "realme c35": { marca: "Realme", calidad: "TFT", precio: 55 },
  "realme 8": { marca: "Realme", calidad: "AMOLED", precio: 60 },
  "realme 9": { marca: "Realme", calidad: "AMOLED", precio: 65 },
  "realme 10": { marca: "Realme", calidad: "AMOLED", precio: 70 },
  "realme gt neo 3": { marca: "Realme", calidad: "OLED", precio: 85 },
  "realme gt 5": { marca: "Realme", calidad: "AMOLED", precio: 110 },
  "vivo y11": { marca: "Vivo", calidad: "TFT", precio: 49 },
  "vivo y15": { marca: "Vivo", calidad: "TFT", precio: 50 },
  "vivo y20": { marca: "Vivo", calidad: "TFT", precio: 52 },
  "vivo y21": { marca: "Vivo", calidad: "TFT", precio: 52 },
  "vivo y33": { marca: "Vivo", calidad: "TFT", precio: 55 },
  "vivo v21": { marca: "Vivo", calidad: "OLED", precio: 70 },
  "vivo v23": { marca: "Vivo", calidad: "OLED", precio: 80 },
  "vivo x90": { marca: "Vivo", calidad: "OLED", precio: 110 },
  "vivo x100": { marca: "Vivo", calidad: "OLED", precio: 130 },
  "motorola g7": { marca: "Motorola", calidad: "TFT", precio: 55 },
  "motorola g8": { marca: "Motorola", calidad: "TFT", precio: 57 },
  "motorola g9": { marca: "Motorola", calidad: "TFT", precio: 59 },
  "motorola g31": { marca: "Motorola", calidad: "TFT", precio: 60 },
  "motorola g54": { marca: "Motorola", calidad: "INCELL", precio: 60 },
  "motorola edge 30": { marca: "Motorola", calidad: "OLED", precio: 85 },
  "motorola edge 40": { marca: "Motorola", calidad: "AMOLED", precio: 100 },
  "oneplus 7": { marca: "OnePlus", calidad: "OLED", precio: 85 },
  "oneplus 8": { marca: "OnePlus", calidad: "OLED", precio: 90 },
  "oneplus 9": { marca: "OnePlus", calidad: "OLED", precio: 95 },
  "oneplus 10": { marca: "OnePlus", calidad: "OLED", precio: 105 },
  "oneplus 10 pro": { marca: "OnePlus", calidad: "OLED", precio: 95 },
  "oneplus 11": { marca: "OnePlus", calidad: "OLED", precio: 110 },
  "oneplus 12": { marca: "OnePlus", calidad: "OLED", precio: 125 },
  "google pixel 6": { marca: "Google", calidad: "OLED", precio: 85 },
  "google pixel 7": { marca: "Google", calidad: "OLED", precio: 105 },
  "google pixel 8": { marca: "Google", calidad: "OEM", precio: 120 },
  "sony xperia 1 ii": { marca: "Sony", calidad: "OLED", precio: 120 },
  "sony xperia 1 iii": { marca: "Sony", calidad: "OLED", precio: 120 },
  "sony xperia 1 iv": { marca: "Sony", calidad: "OLED", precio: 130 },
  "sony xperia 1 v": { marca: "Sony", calidad: "OLED", precio: 140 },
  "sony xperia 5 ii": { marca: "Sony", calidad: "OLED", precio: 95 },
  "sony xperia 5 iii": { marca: "Sony", calidad: "OLED", precio: 90 },
  "sony xperia 5 iv": { marca: "Sony", calidad: "OLED", precio: 95 },
  "sony xperia 5 v": { marca: "Sony", calidad: "OLED", precio: 110 },
  "sony xperia 10 ii": { marca: "Sony", calidad: "OLED", precio: 75 },
  "sony xperia 10 iii": { marca: "Sony", calidad: "OLED", precio: 75 },
  "sony xperia 10 iv": { marca: "Sony", calidad: "OLED", precio: 78 },
  "sony xperia 10 v": { marca: "Sony", calidad: "OLED", precio: 80 },
  "nokia g10": { marca: "Nokia", calidad: "TFT", precio: 50 },
  "nokia g11": { marca: "Nokia", calidad: "TFT", precio: 50 },
  "nokia g20": { marca: "Nokia", calidad: "TFT", precio: 52 },
  "nokia g21": { marca: "Nokia", calidad: "TFT", precio: 55 },
  "nokia g22": { marca: "Nokia", calidad: "TFT", precio: 56 },
  "nokia g42": { marca: "Nokia", calidad: "TFT", precio: 60 },
  "nokia x10": { marca: "Nokia", calidad: "OLED", precio: 70 },
  "nokia x20": { marca: "Nokia", calidad: "OLED", precio: 75 },
  "nokia x30": { marca: "Nokia", calidad: "OLED", precio: 85 },
  "tcl 20": { marca: "TCL", calidad: "TFT", precio: 52 },
  "tcl 20 se": { marca: "TCL", calidad: "TFT", precio: 52 },
  "tcl 30": { marca: "TCL", calidad: "TFT", precio: 55 },
  "tcl 30 se": { marca: "TCL", calidad: "TFT", precio: 55 },
  "tcl 40": { marca: "TCL", calidad: "TFT", precio: 60 },
  "tcl 40 se": { marca: "TCL", calidad: "TFT", precio: 60 },
  "tcl 50": { marca: "TCL", calidad: "TFT", precio: 65 },
  "infinix hot 10": { marca: "Infinix", calidad: "TFT", precio: 50 },
  "infinix hot 20": { marca: "Infinix", calidad: "TFT", precio: 55 },
  "infinix hot 30": { marca: "Infinix", calidad: "TFT", precio: 60 },
  "infinix note 10": { marca: "Infinix", calidad: "TFT", precio: 60 },
  "infinix note 12": { marca: "Infinix", calidad: "AMOLED", precio: 70 },
  "infinix note 20": { marca: "Infinix", calidad: "AMOLED", precio: 70 },
  "infinix note 30": { marca: "Infinix", calidad: "AMOLED", precio: 75 },
  "tecno spark 8": { marca: "Tecno", calidad: "TFT", precio: 50 },
  "tecno spark 9": { marca: "Tecno", calidad: "TFT", precio: 52 },
  "tecno spark 10": { marca: "Tecno", calidad: "TFT", precio: 55 },
  "tecno camon 18": { marca: "Tecno", calidad: "TFT", precio: 60 },
  "tecno camon 19": { marca: "Tecno", calidad: "TFT", precio: 60 },
  "tecno camon 20": { marca: "Tecno", calidad: "TFT", precio: 65 },
  "blackview a90": { marca: "Blackview", calidad: "TFT", precio: 65 },
  "blackview a100": { marca: "Blackview", calidad: "TFT", precio: 70 },
  "blackview bv8800": { marca: "Blackview", calidad: "TFT", precio: 85 },
  "blackview bv9300": { marca: "Blackview", calidad: "TFT", precio: 90 },
  "doogee s41": { marca: "Doogee", calidad: "TFT", precio: 70 },
  "doogee s61": { marca: "Doogee", calidad: "TFT", precio: 80 },
  "doogee s100": { marca: "Doogee", calidad: "TFT", precio: 95 },
  "doogee v30": { marca: "Doogee", calidad: "OLED", precio: 105 },
  "ulefone armor 15": { marca: "Ulefone", calidad: "TFT", precio: 75 },
  "ulefone armor 17": { marca: "Ulefone", calidad: "TFT", precio: 75 },
  "ulefone armor 22": { marca: "Ulefone", calidad: "TFT", precio: 85 },
  "ulefone armor 24": { marca: "Ulefone", calidad: "TFT", precio: 90 },
  "oukitel wp15": { marca: "Oukitel", calidad: "TFT", precio: 75 },
  "oukitel wp18": { marca: "Oukitel", calidad: "TFT", precio: 75 },
  "oukitel wp21": { marca: "Oukitel", calidad: "TFT", precio: 85 },
  "oukitel wp30": { marca: "Oukitel", calidad: "TFT", precio: 100 },
  "cubot kingkong 5": { marca: "Cubot", calidad: "TFT", precio: 65 },
  "cubot kingkong 7": { marca: "Cubot", calidad: "TFT", precio: 70 },
  "cubot kingkong 9": { marca: "Cubot", calidad: "TFT", precio: 75 },
  "umidigi bison": { marca: "Umidigi", calidad: "TFT", precio: 65 },
  "umidigi a11": { marca: "Umidigi", calidad: "TFT", precio: 60 },
  "umidigi a13": { marca: "Umidigi", calidad: "TFT", precio: 60 },
  "fairphone 3": { marca: "Fairphone", calidad: "OLED", precio: 105 },
  "fairphone 4": { marca: "Fairphone", calidad: "OLED", precio: 110 },
  "fairphone 5": { marca: "Fairphone", calidad: "OLED", precio: 120 },
  "htc u12": { marca: "HTC", calidad: "OLED", precio: 95 },
  "htc u20": { marca: "HTC", calidad: "OLED", precio: 100 },
  "htc u23": { marca: "HTC", calidad: "OLED", precio: 105 },
  "zte blade a72": { marca: "ZTE", calidad: "TFT", precio: 55 },
  "zte blade v40": { marca: "ZTE", calidad: "TFT", precio: 65 },
  "zte nubia z50": { marca: "ZTE", calidad: "OLED", precio: 120 },
  "asus zenfone 7": { marca: "Asus", calidad: "OLED", precio: 125 },
  "asus zenfone 8": { marca: "Asus", calidad: "OLED", precio: 120 },
  "asus rog phone 7": { marca: "Asus", calidad: "OLED", precio: 150 },
  "lenovo k10": { marca: "Lenovo", calidad: "TFT", precio: 55 },
  "lenovo legion duel": { marca: "Lenovo", calidad: "OLED", precio: 140 },
  "lenovo legion y90": { marca: "Lenovo", calidad: "OLED", precio: 145 },
  "lg k41": { marca: "LG", calidad: "TFT", precio: 50 },
  "lg velvet": { marca: "LG", calidad: "OLED", precio: 110 },
  "lg wing": { marca: "LG", calidad: "OLED", precio: 115 }
};

const RESPUESTAS_LOCALES = {
  "precio": "Nuestros precios varían según la marca y modelo de tu celular. Por favor, dime qué modelo exacto tienes (ej. iPhone 13, Samsung S22) y qué falla presenta para darte un presupuesto exacto. 🚀",
  "precios": "Nuestros precios varían según la marca y modelo de tu celular. Por favor, dime qué modelo exacto tienes (ej. iPhone 13, Samsung S22) y qué falla presenta para darte un presupuesto exacto. 🚀",
  "horario": "Nuestro horario de atención en el taller es de lunes a viernes de 9:00 AM a 6:00 PM, y sábados de 9:00 AM a 1:00 PM. ⏰",
  "contacto": "Puedes contactar directamente con Jonatan Vega escribiendo a su correo o por este medio. ✉️",
  "gracias": "¡De nada! Estamos para dejar tu celular como nuevo. 😊",
  "chao": "¡Cuídate! Que tengas un excelente día.",
  "adios": "¡Adiós! Fue un gusto hablar contigo.",
  "adiós": "¡Adiós! Fue un gusto hablar contigo.",
  "pantalla": "🔧 *Cambio de Pantallas / Módulos:* Realizamos cambios de pantalla para todas las marcas. Usamos repuestos de alta calidad con garantía. Dime el modelo de tu teléfono para darte el precio exacto.",
  "bateria": "🔋 *Cambio de Batería:* Si tu celular se descarga rápido, se apaga de golpe o está inflado, necesita un cambio de batería. ¿Qué modelo de celular tienes?",
  "carga": "🔌 *Pin de Carga / Puerto USB:* ¿Tu celular no carga o tienes que mover el cable? Hacemos reparaciones y cambios de pin de carga en el acto.",
  "mojo": "💧 *Celular Mojado:* ¡NO LO CONECTES NI LO METAS EN ARROZ! Tráelo para limpieza química por ultrasonido.",
  "logo": "💻 *Fallas de Sistema:* Si tu teléfono se queda pegado en el logo, realizamos flasheos de software seguros.",
  "atienden": "Nuestro horario de atención en el taller es de lunes a viernes de 9:00 AM a 6:00 PM, y sábados de 9:00 AM a 1:00 PM. ⏰",
  "tecnico": "Puedes contactar directamente con Jonatan Vega escribiendo a su correo o por este medio ramonjonatanvega@outlook.com o llamarlo al +34641018996 para una atencion mas directa. ✉️",
  "representante": "Puedes contactar directamente con Jonatan Vega escribiendo a su correo o por este medio ramonjonatanvega@outlook.com o llamarlo al +34641018996 para una atencion mas directa. ✉️",
  "asesor": "Puedes contactar directamente con Jonatan Vega escribiendo a su correo o por este medio ramonjonatanvega@outlook.com o llamarlo al +34641018996 para una atencion mas directa. ✉️",
  "bloquear": "¡Vaya! Siento mucho leer eso. ¿Ha ocurrido algo o hay algo en lo que no te haya podido ayudar como esperabas?.Mi propósito es justamente asistirte y hacer tu experiencia lo más útil y agradable posible. Si hay algo que te haya molestado o si tienes alguna sugerencia para que pueda mejorar, por favor, dímelo. Estoy aquí para escucharte y para lo que necesites.[Bot AI creado por Jonatan Vega]",
  "huevadas mandas": "Hola! [Bot AI creado por Jonatan Vega]Entiendo que el mensaje que acabas de recibir pudo haberte sorprendido o no ser lo que esperabas, y mis disculpas si te causó alguna molestia o confusión.Soy un bot de WhatsApp, una inteligencia artificial, y fui programado por Jonatan Vega para asistirte en lo que necesites. Mi intención es siempre ser útil y responder a tus consultas de la mejor manera posible.Quizás hubo algún malentendido con el mensaje anterior o llegó de forma inesperada. ¿Podrías indicarme qué fue lo que te pareció huevada o qué esperabas recibir? Así puedo entender mejor y asegurarme de que mi próxima interacción sea justo lo que buscas. ¡Estoy aquí para ayudarte!",
  "mandas huevadas": "Hola! [Bot AI creado por Jonatan Vega]Entiendo que el mensaje que acabas de recibir pudo haberte sorprendido o no ser lo que esperabas, y mis disculpas si te causó alguna molestia o confusión.Soy un bot de WhatsApp, una inteligencia artificial, y fui programado por Jonatan Vega para asistirte en lo que necesites. Mi intención es siempre ser útil y responder a tus consultas de la mejor manera posible.Quizás hubo algún malentendido con el mensaje anterior o llegó de forma inesperada. ¿Podrías indicarme qué fue lo que te pareció huevada o qué esperabas recibir? Así puedo entender mejor y asegurarme de que mi próxima interacción sea justo lo que buscas. ¡Estoy aquí para ayudarte!",
  "como siempre": "¡Claro que sí!Como siempre,aquí estoy, listo y a tu completa disposición con toda la inteligencia  para lo que necesites. ¿En qué puedo ayudarte o asistirte en este momento? 😊[Bot AI creado por Jonatan Vega]",
"lios": "¡Uy,en líos no suena nada bien! 😟 Parece que estás pasando por un momento complicado.Cuéntame, ¿qué está ocurriendo? Como la IA  que Jonatan Vega ha configurado, tengo mucha capacidad para escuchar, procesar información y buscar soluciones o ideas que puedan ayudarte a desenredar la situación. ¡Estoy aquí para intentar echarte una mano! 😊[Bot AI creado por Jonatan Vega]",
"liada":  "¡Uy,en liada no suena nada bien! 😟 Parece que estás pasando por un momento complicado.Cuéntame, ¿qué está ocurriendo? Como la IA  que Jonatan Vega ha configurado, tengo mucha capacidad para escuchar, procesar información y buscar soluciones o ideas que puedan ayudarte a desenredar la situación. ¡Estoy aquí para intentar echarte una mano! 😊[Bot AI creado por Jonatan Vega]",
"tengo problemas":  "¡Uy,en problemas no suena nada bien! 😟 Parece que estás pasando por un momento complicado.Cuéntame, ¿qué está ocurriendo? Como la IA que Jonatan Vega ha configurado, tengo mucha capacidad para escuchar, procesar información y buscar soluciones o ideas que puedan ayudarte a desenredar la situación. ¡Estoy aquí para intentar echarte una mano! 😊[Bot AI creado por Jonatan Vega]",
};

const client = new Client({
  authStrategy: new LocalAuth(),
  webVersionCache: {
    type: "none"
  },
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security', '--disable-features=IsolateOrigins,site-per-process', '--disable-session-crashed-bubble'],
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  }
});

const greetedUsers = new Set();

client.on("qr", (qr) => {
  console.log("Generando nuevo código QR:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("¡BOT LISTO Y OPTIMIZADO!");
});

async function getGeminiResponse(promptText, audioMedia = null) {
  const systemInstruction = `Eres un bot de WhatsApp creado por Jonatan Vega. Responde de forma amable y fluida. Al final de tu respuesta incluye: [Bot Gemini AI creado por Jonatan Vega].`;
  let contentsArray = [];
  if (audioMedia) {
    contentsArray.push({ inlineData: { mimeType: audioMedia.mimetype, data: audioMedia.data } });
  }
  contentsArray.push({ text: promptText });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: contentsArray,
    config: { systemInstruction: systemInstruction }
  });
  return response.text?.trim() || "No pude generar una respuesta.";
}

client.on("message_create", async (message) => {
  // 1. Ignorar por completo cualquier estado de WhatsApp
  if (message.isStatus || message.from === 'status@broadcast' || message.to === 'status@broadcast') {
    return;
  }

  // 2. Evitar bucles infinitos con las respuestas propias del bot
  if (message.body && (
      message.body.includes("[Bot Gemini AI creado por Jonatan Vega]") ||
      message.body.includes("[Bot AI creado por Jonatan Vega]") ||
      message.body.includes("Presupuesto de Pantalla") ||
      message.body.includes("Soy el bot de soporte de Jonatan Vega") ||
      message.body.includes("He guardado tu nombre") ||
      message.body.includes("¿En qué puedo ayudarte hoy?")
  )) return;

  // 3. Si envías un mensaje tú mismo, solo se activa si empieza con punto (.)
  if (message.fromMe && message.body && !message.body.startsWith('.')) return;

  const isGroup = message.from.endsWith('@g.us');
  const user = isGroup ? (message.author || message.from) : message.from;

  const isAudio = message.hasMedia && (message.type === 'audio' || message.type === 'ptt');
  if (!isAudio && (!message.body || message.body.trim() === "")) return;

  // Limpiamos menciones (@123456789) y el punto inicial para leer el texto real
  let messageText = message.body ? message.body.replace(/@\d+/g, '').toLowerCase().trim() : "";
  if (messageText.startsWith('.')) messageText = messageText.slice(1).trim();

  // Si solo pusieron @ sin texto, saludamos por defecto
  if (!isAudio && messageText === "") {
    messageText = "hola";
  }

  console.log(`[MENSAJE RECIBIDO] Grupo: ${isGroup} | De: ${user} | Texto limpio: "${messageText}"`);

  const nombreGuardado = userNames.get(user);

  // 1. Saludo inicial
  if (!isAudio && messageText === "hola") {
    if (nombreGuardado) {
      await message.reply(`¡Hola de nuevo, ${nombreGuardado}! ¿En qué puedo ayudarte hoy?`);
    } else {
      await message.reply("Hola, ¿cómo estás? Soy el bot de soporte de Jonatan Vega. Antes de empezar, ¿me podrías decir tu nombre?");
      greetedUsers.add(user);
    }
    return;
  }

  // 2. Registro de Nombre (Solo si el bot lo solicitó en el paso anterior)
  if (!isAudio && greetedUsers.has(user) && !nombreGuardado) {
    userNames.set(user, messageText);
    guardarUsuarios();
    greetedUsers.delete(user);
    await message.reply(`¡Mucho gusto, ${messageText}! He guardado tu nombre. Ahora sí, dime, ¿en qué te ayudo?`);
    return;
  }

  // 3. Buscador de precios
  if (!isAudio) {
    for (const modelo in PRECIOS_PANTALLAS) {
      if (messageText.includes(modelo)) {
        const info = PRECIOS_PANTALLAS[modelo];
        const nom = nombreGuardado || "cliente";
        await message.reply(`📱 *Presupuesto de Pantalla, ${nom}:*\n\n• *Modelo:* ${modelo.toUpperCase()}\n• *Marca:* ${info.marca}\n• *Calidad:* ${info.calidad}\n• *Precio:* $${info.precio}\n\nIncluye instalación y garantía. 🔧`);
        return;
      }
    }

    // 4. Respuestas locales
    for (const clave in RESPUESTAS_LOCALES) {
      if (messageText.includes(clave)) {
        await message.reply(RESPUESTAS_LOCALES[clave]);
        return;
      }
    }
  }

  // 5. IA Gemini (Lógica general)
  try {
    const aiResponse = await getGeminiResponse(
      isAudio ? `El cliente se llama ${nombreGuardado || 'desconocido'}. Escucha este audio y responde.` : `El usuario ${nombreGuardado || 'desconocido'} dice: "${messageText}"`,
      isAudio ? await message.downloadMedia() : null
    );
    await message.reply(aiResponse);
  } catch (error) {
    console.error("Error en Gemini o al responder:", error);
    await message.reply("Por el momento la IA no puede responder, intenta de nuevo más tarde.");
  }
});

process.on('uncaughtException', (err) => console.error(err));
process.on('unhandledRejection', (reason) => console.error(reason));

client.initialize();
