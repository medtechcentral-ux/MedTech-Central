
import React, { useState } from "react";
import { motion } from "framer-motion";

type Product = {
  id: string;
  category: string;
  title: string;
  price: string;
  img: string;
  affiliate: string;
  tagline: string;
  description: string;
  specs?: string[];
  pros?: string[];
  cons?: string[];
};

const CATEGORIES = [
  {
    "id": "fitness",
    "name": "Fitness",
    "icon": "\ud83d\udcaa"
  },
  {
    "id": "sleep",
    "name": "Sleep",
    "icon": "\ud83d\udecc"
  },
  {
    "id": "recovery",
    "name": "Recovery",
    "icon": "\ud83e\ude7a"
  },
  {
    "id": "diagnostics",
    "name": "Diagnostics",
    "icon": "\ud83d\udd2c"
  },
  {
    "id": "wellness",
    "name": "Wellness",
    "icon": "\ud83c\udf31"
  },
  {
    "id": "performance",
    "name": "Performance",
    "icon": "\ud83d\udcc8"
  }
];

const PRODUCTS: Product[] = JSON.parse(`[{"id": "fitness-01", "category": "fitness", "title": "Fitbit Charge 6", "price": "$159", "img": "https://m.media-amazon.com/images/I/61nc3ZDJRML._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B0CGLQCZCP", "tagline": "Advanced fitness tracker", "description": "Reliable daily activity and heart-rate tracking with built-in GPS and easy app integration.", "specs": ["Heart rate", "GPS", "7-day battery"], "pros": ["Comfortable", "Great sleep tracking"], "cons": ["Limited third\u2011party apps"]}, {"id": "fitness-02", "category": "fitness", "title": "Garmin Forerunner 265", "price": "$449", "img": "https://m.media-amazon.com/images/I/71hS-bRMyqL._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B0BTYV4K81", "tagline": "GPS running smartwatch", "description": "Focused on runners: advanced training metrics, adaptive coaching and long battery life.", "specs": ["VO2 Max", "Training Load", "AMOLED"], "pros": ["Detailed metrics"], "cons": ["Pricey"]}, {"id": "fitness-03", "category": "fitness", "title": "Apple Watch Series 9", "price": "$399", "img": "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MKMY3_VW_34FR+watch-45-alum-starlight-cell-7s_VW_34FR_WF_CO_GEO_US?wid=800&hei=800&fmt=jpeg&qlt=95&.v=1690877333388", "affiliate": "https://www.apple.com/watch/", "tagline": "All-in-one health smartwatch", "description": "ECG, fall detection, fitness tracking and a large app ecosystem make it a versatile health device.", "specs": ["ECG", "Crash Detection", "Cellular"], "pros": ["Rich features"], "cons": ["Battery life"]}, {"id": "fitness-04", "category": "fitness", "title": "Coros Pace 3", "price": "$299", "img": "https://coros.com/wp-content/uploads/2023/07/pace3_product.png", "affiliate": "https://coros.com/", "tagline": "Lightweight GPS sport watch", "description": "Designed for runners and triathletes with accurate GPS and long battery life.", "specs": ["GPS", "Lightweight", "Long battery"], "pros": ["Affordable for features"], "cons": ["Few smart features"]}, {"id": "fitness-05", "category": "fitness", "title": "Whoop 4.0", "price": "$30/mo", "img": "https://m.media-amazon.com/images/I/51Dp2PbgJUL._AC_SL1500_.jpg", "affiliate": "https://www.whoop.com/", "tagline": "Subscription-based performance tracker", "description": "Focuses on recovery, strain and sleep, with continuous metrics for athletes.", "specs": ["24/7 HR", "Strain score"], "pros": ["Actionable recovery insights"], "cons": ["Subscription cost"]}, {"id": "fitness-06", "category": "fitness", "title": "Samsung Galaxy Watch6", "price": "$279", "img": "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-r920nzkgmea/gallery/levant-galaxy-watch6-r920-sm-r920nzkgmea-534827454?$684_547_PNG$", "affiliate": "https://www.samsung.com/", "tagline": "Smartwatch with health features", "description": "Robust smartwatch with many fitness tracking tools and a polished OS.", "specs": ["HR", "Sleep tracking", "Apps"], "pros": ["Versatile"], "cons": ["Tizen app ecosystem smaller"]}, {"id": "fitness-07", "category": "fitness", "title": "Polar Vantage V3", "price": "$499", "img": "https://www.polar.com/Content/Images/product/vantage_v3.png", "affiliate": "https://www.polar.com/", "tagline": "Multisport performance watch", "description": "High-precision sensors for athletes and long battery life.", "specs": ["Precision HR", "Training Load"], "pros": ["Pro-level metrics"], "cons": ["Complex UI"]}, {"id": "fitness-08", "category": "fitness", "title": "Xiaomi Smart Band 8", "price": "$49", "img": "https://m.media-amazon.com/images/I/61cQo+YyGvL._AC_SL1500_.jpg", "affiliate": "https://www.mi.com/", "tagline": "Affordable tracker", "description": "Basic activity tracking and excellent battery life at a low price point.", "specs": ["Basic HR", "Sleep"], "pros": ["Very affordable"], "cons": ["Limited advanced metrics"]}, {"id": "fitness-09", "category": "fitness", "title": "Garmin Venu 3", "price": "$399", "img": "https://m.media-amazon.com/images/I/71X8lm2qCwL._AC_SL1500_.jpg", "affiliate": "https://www.garmin.com/", "tagline": "AMOLED fitness smartwatch", "description": "Balanced smartwatch with bright display and fitness features.", "specs": ["AMOLED", "HR", "GPS"], "pros": ["Bright screen"], "cons": ["Pricey"]}, {"id": "fitness-10", "category": "fitness", "title": "Fitbit Sense 2", "price": "$249", "img": "https://m.media-amazon.com/images/I/71Kr2mJ8QvL._AC_SL1500_.jpg", "affiliate": "https://www.fitbit.com/", "tagline": "Stress & health smartwatch", "description": "Includes stress management, ECG and extensive health features.", "specs": ["Stress monitoring", "ECG"], "pros": ["Health-focused"], "cons": ["Subscription for full features"]}, {"id": "sleep-01", "category": "sleep", "title": "Oura Ring Gen3", "price": "$299", "img": "https://m.media-amazon.com/images/I/51yDLOhYZGL._AC_SL1500_.jpg", "affiliate": "https://ouraring.com/product/rings", "tagline": "Ring-based sleep & readiness tracker", "description": "Discrete ring that monitors sleep stages, HRV, temperature and gives readiness scores.", "specs": ["Sleep staging", "HRV", "Temp"], "pros": ["Comfortable"], "cons": ["Subscription features"]}, {"id": "sleep-02", "category": "sleep", "title": "Withings Sleep Analyzer", "price": "$149", "img": "https://m.media-amazon.com/images/I/71wUZw3GWtL._AC_SL1500_.jpg", "affiliate": "https://www.withings.com/", "tagline": "Under-mattress sleep sensor", "description": "Non-wearable sensor that tracks sleep metrics and snore detection.", "specs": ["Under-mattress", "Apnea detection"], "pros": ["Non-intrusive"], "cons": ["Less granular than wearables"]}, {"id": "sleep-03", "category": "sleep", "title": "Dreem Headband", "price": "$399", "img": "https://dreem.com/_next/image?url=%2Fimages%2Fdreem-3.jpg&w=1200&q=75", "affiliate": "https://dreem.com/", "tagline": "EEG-based sleep coaching", "description": "Headband uses EEG to provide feedback and training to improve sleep.", "specs": ["EEG", "Coaching"], "pros": ["Scientifically focused"], "cons": ["Wearable comfort"]}, {"id": "sleep-04", "category": "sleep", "title": "Eight Sleep Pod Pro", "price": "$2499", "img": "https://m.media-amazon.com/images/I/81z3q+Jm3XL._AC_SL1500_.jpg", "affiliate": "https://www.eightsleep.com/", "tagline": "Temperature-regulated mattress", "description": "Active temperature control to improve sleep thermoregulation.", "specs": ["Temp control", "App"], "pros": ["Effective cooling/heating"], "cons": ["High cost"]}, {"id": "sleep-05", "category": "sleep", "title": "Hatch Restore", "price": "$129", "img": "https://m.media-amazon.com/images/I/71m8nGkZp7L._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B0C4X9Y69Q", "tagline": "Sound & light sleep device", "description": "Combines customizable light, sound and guided routines to improve sleep.", "specs": ["Light", "Sound", "Routines"], "pros": ["User-friendly"], "cons": ["Subscription features"]}, {"id": "sleep-06", "category": "sleep", "title": "ResMed AirMini", "price": "$699", "img": "https://www.resmed.com/content/dam/resmed/pa/en/products/airmini/airmini-hero.png", "affiliate": "https://www.resmed.com/", "tagline": "Portable CPAP for sleep apnea", "description": "Compact CPAP device for travel use (prescription required in some regions).", "specs": ["Portable", "CPAP"], "pros": ["Compact"], "cons": ["Prescription required"]}, {"id": "sleep-07", "category": "sleep", "title": "SleepScore Max", "price": "$149", "img": "https://m.media-amazon.com/images/I/71w4Yzqg8sL._AC_SL1500_.jpg", "affiliate": "https://www.sleepscore.com/", "tagline": "Contactless sleep monitor", "description": "Non-contact sleep assessment with expert insights.", "specs": ["Contactless", "Score"], "pros": ["Easy to use"], "cons": ["Less wearable accuracy"]}, {"id": "sleep-08", "category": "sleep", "title": "Philips Somneo", "price": "$199", "img": "https://m.media-amazon.com/images/I/81G1F3Pj6TL._AC_SL1500_.jpg", "affiliate": "https://www.usa.philips.com/", "tagline": "Sunrise wake-up light", "description": "Personalized dawn simulation and sound to improve wake routines.", "specs": ["Sunrise", "Sound"], "pros": ["Gentle wake-ups"], "cons": ["May be large"]}, {"id": "sleep-09", "category": "sleep", "title": "Beddit Sleep Monitor", "price": "$149", "img": "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/beddit-hero-201902?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1548194259512", "affiliate": "https://www.apple.com/beddit/", "tagline": "Under-sheet sleep strip", "description": "Integrates with Apple Health to track sleep without wearing a device.", "specs": ["Under-sheet", "Apple Health"], "pros": ["Seamless integration"], "cons": ["Requires proper placement"]}, {"id": "sleep-10", "category": "sleep", "title": "Casper Glow Light", "price": "$129", "img": "https://images.ctfassets.net/9rzq6x9dnr3s/3ZzH1u1eZ2x4oQ9cS6cSk7/1b5e8f0e63d3fd8f8c1da1a0ad0c1b3a/glow-hero-1.jpg", "affiliate": "https://casper.com/", "tagline": "Gentle bedside light", "description": "Soft light to help wind down and maintain circadian rhythm.", "specs": ["Soft light", "Timer"], "pros": ["Simple to use"], "cons": ["Limited features"]}, {"id": "recovery-01", "category": "recovery", "title": "Theragun PRO", "price": "$599", "img": "https://m.media-amazon.com/images/I/61XfYl8LqOL._AC_SL1500_.jpg", "affiliate": "https://www.therabody.com/", "tagline": "High-end percussive massager", "description": "Deep muscle treatment with multiple attachments for targeted therapy.", "specs": ["6 attachments", "Bluetooth"], "pros": ["Powerful"], "cons": ["Loud"]}, {"id": "recovery-02", "category": "recovery", "title": "Hypervolt 2 Pro", "price": "$399", "img": "https://m.media-amazon.com/images/I/61aY7YQU9ML._AC_SL1500_.jpg", "affiliate": "https://hyperice.com/", "tagline": "Percussive massage device", "description": "Quiet, effective percussion therapy for recovery.", "specs": ["QuietGlide", "Bluetooth"], "pros": ["Quiet operation"], "cons": ["Pricey"]}, {"id": "recovery-03", "category": "recovery", "title": "NormaTec 3", "price": "$899", "img": "https://m.media-amazon.com/images/I/81YwoCZZr4L._AC_SL1500_.jpg", "affiliate": "https://hyperice.com/", "tagline": "Compression recovery system", "description": "Sequential pneumatic compression to reduce soreness and accelerate recovery.", "specs": ["Sequential compression"], "pros": ["Clinically used"], "cons": ["Expensive"]}, {"id": "recovery-04", "category": "recovery", "title": "Compex Wireless", "price": "$199", "img": "https://m.media-amazon.com/images/I/71x7k9u6qUL._AC_SL1500_.jpg", "affiliate": "https://www.compex.com/", "tagline": "EMS device for recovery", "description": "Wireless electrical muscle stimulation for recovery and conditioning.", "specs": ["EMS", "Portable"], "pros": ["Targeted stimulation"], "cons": ["Pads wear out"]}, {"id": "recovery-05", "category": "recovery", "title": "NormaTec GO", "price": "$399", "img": "https://m.media-amazon.com/images/I/61rG2c5sGFL._AC_SL1500_.jpg", "affiliate": "https://hyperice.com/", "tagline": "Portable compression boots", "description": "On-the-go compression recovery with app control.", "specs": ["Portable", "App"], "pros": ["Convenient"], "cons": ["Costly"]}, {"id": "recovery-06", "category": "recovery", "title": "Marc Pro Plus", "price": "$549", "img": "https://marcpro.com/images/marcpro-plus.png", "affiliate": "https://marcpro.com/", "tagline": "Muscle stimulation for recovery", "description": "Designed for accelerated muscle recovery and performance readiness.", "specs": ["EMS", "Clinically used"], "pros": ["Effective recovery"], "cons": ["Learning curve"]}, {"id": "recovery-07", "category": "recovery", "title": "PowerDot Duo", "price": "$199", "img": "https://m.media-amazon.com/images/I/61p7W0Qe5GL._AC_SL1500_.jpg", "affiliate": "https://powerdot.com/", "tagline": "Smart TENS/EMS", "description": "App-controlled muscle stimulation for recovery and performance.", "specs": ["App control", "Portable"], "pros": ["Smart control"], "cons": ["Subscription for content"]}, {"id": "recovery-08", "category": "recovery", "title": "Cold Plunge Tub", "price": "$1295", "img": "https://coldplunge.com/images/cold_plunge_hero.jpg", "affiliate": "https://coldplunge.com/", "tagline": "At-home cold plunge", "description": "Controlled cold water immersion for advanced recovery protocols.", "specs": ["Cold therapy"], "pros": ["Powerful recovery"], "cons": ["Requires space"]}, {"id": "recovery-09", "category": "recovery", "title": "Theragun Mini", "price": "$199", "img": "https://m.media-amazon.com/images/I/61B7V8r0E8L._AC_SL1500_.jpg", "affiliate": "https://www.therabody.com/", "tagline": "Compact percussion massager", "description": "Portable percussion device for travel and quick relief.", "specs": ["Compact", "Portable"], "pros": ["Convenient"], "cons": ["Less power"]}, {"id": "recovery-10", "category": "recovery", "title": "Recoup Cryosphere", "price": "$49", "img": "https://m.media-amazon.com/images/I/61JQ9kzTkWL._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B07FCTJ82R", "tagline": "Cold massage roller", "description": "Reusable cold roller for soreness relief and mobility.", "specs": ["Cold therapy"], "pros": ["Affordable"], "cons": ["Limited coverage"]}, {"id": "diagnostics-01", "category": "diagnostics", "title": "Omron Platinum", "price": "$79", "img": "https://m.media-amazon.com/images/I/71RjP4fZABL._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B07RQ5QKLM", "tagline": "Home blood pressure monitor", "description": "Clinically validated blood pressure monitor with Bluetooth connectivity.", "specs": ["Bluetooth", "Clinically validated"], "pros": ["Accurate"], "cons": ["Cuff fit"]}, {"id": "diagnostics-02", "category": "diagnostics", "title": "AliveCor KardiaMobile 6L", "price": "$149", "img": "https://m.media-amazon.com/images/I/71y8p+3aV6L._AC_SL1500_.jpg", "affiliate": "https://www.alivecor.com/", "tagline": "Portable 6-lead ECG", "description": "FDA-cleared ECG device for at-home heart monitoring.", "specs": ["6-lead ECG", "App"], "pros": ["Clinical grade"], "cons": ["Requires interpretation"]}, {"id": "diagnostics-03", "category": "diagnostics", "title": "Dexcom G7 Sensor", "price": "Varies", "img": "https://m.media-amazon.com/images/I/71cLjdX7uRL._AC_SL1500_.jpg", "affiliate": "https://www.dexcom.com/", "tagline": "Continuous glucose monitor", "description": "Real-time glucose monitoring for diabetes management.", "specs": ["Real-time"], "pros": ["Immediate alerts"], "cons": ["Cost/subscription"]}, {"id": "diagnostics-04", "category": "diagnostics", "title": "Abbott FreeStyle Libre 2", "price": "Varies", "img": "https://www.myfreestyle.com/content/dam/myfreestyle/products/fsl-2/fsl-2-product.png", "affiliate": "https://www.freestylelibre.us/", "tagline": "Flash glucose monitoring", "description": "Sensor worn on the arm for glucose readings via scan or app.", "specs": ["Sensor", "App"], "pros": ["Convenient"], "cons": ["Sensor replacement"]}, {"id": "diagnostics-05", "category": "diagnostics", "title": "Philips Pulse Oximeter", "price": "$29", "img": "https://m.media-amazon.com/images/I/61oU+XN1J8L._AC_SL1500_.jpg", "affiliate": "https://www.usa.philips.com/", "tagline": "Fingertip SpO2 monitor", "description": "Quick oxygen saturation readings for spot checks.", "specs": ["SpO2", "Pulse"], "pros": ["Fast"], "cons": ["Not continuous"]}, {"id": "diagnostics-06", "category": "diagnostics", "title": "iHealth No-Touch Thermometer", "price": "$29", "img": "https://m.media-amazon.com/images/I/61vM9rP6vzL._AC_SL1500_.jpg", "affiliate": "https://ihealthlabs.com/", "tagline": "Infrared thermometer", "description": "Non-contact forehead temperature readings in seconds.", "specs": ["No-touch", "Fast"], "pros": ["Hygienic"], "cons": ["Batteries"]}, {"id": "diagnostics-07", "category": "diagnostics", "title": "Withings Thermo", "price": "$99", "img": "https://m.media-amazon.com/images/I/71v6Zp5a+RL._AC_SL1500_.jpg", "affiliate": "https://www.withings.com/", "tagline": "Temporal artery thermometer", "description": "App-connected thermometer for family use.", "specs": ["App", "Temporal"], "pros": ["Convenient"], "cons": ["Requires calibration"]}, {"id": "diagnostics-08", "category": "diagnostics", "title": "Masimo MightySat", "price": "$229", "img": "https://m.media-amazon.com/images/I/61x3mYk2wdL._AC_SL1500_.jpg", "affiliate": "https://www.masimo.com/", "tagline": "Medical-grade pulse oximeter", "description": "High-accuracy SpO2 monitor used clinically.", "specs": ["Medical-grade"], "pros": ["High accuracy"], "cons": ["Cost"]}, {"id": "diagnostics-09", "category": "diagnostics", "title": "QardioArm", "price": "$99", "img": "https://m.media-amazon.com/images/I/61U9u4j8mPL._AC_SL1500_.jpg", "affiliate": "https://www.getqardio.com/", "tagline": "Portable wireless BP monitor", "description": "Compact, app-connected blood pressure monitor for home use.", "specs": ["Portable", "App"], "pros": ["Portable"], "cons": ["Battery"]}, {"id": "diagnostics-10", "category": "diagnostics", "title": "GE Personal ECG", "price": "$199", "img": "https://www.gehealthcare.com/-/media/feature/product/portable-ecg/portable_ecg_hero_image.jpg", "affiliate": "https://www.gehealthcare.com/", "tagline": "Handheld ECG device", "description": "Portable ECG device for quick cardiac assessments.", "specs": ["Portable ECG"], "pros": ["Portable"], "cons": ["Requires training"]}, {"id": "wellness-01", "category": "wellness", "title": "Muse 2", "price": "$249", "img": "https://m.media-amazon.com/images/I/71bK8UHxZJL._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B07HZ6YWNB", "tagline": "EEG meditation headband", "description": "Provides feedback on brain activity to support meditation practice.", "specs": ["EEG", "Breath"], "pros": ["Insightful"], "cons": ["Subscription"]}, {"id": "wellness-02", "category": "wellness", "title": "Withings Body+ Scale", "price": "$99", "img": "https://m.media-amazon.com/images/I/61tYdExgZ6L._AC_SL1500_.jpg", "affiliate": "https://www.withings.com/", "tagline": "Smart body composition scale", "description": "Tracks weight, body fat, muscle mass and syncs to health apps.", "specs": ["Body comp", "Wi-Fi"], "pros": ["Comprehensive metrics"], "cons": ["Scale placement sensitive"]}, {"id": "wellness-03", "category": "wellness", "title": "Philips Hue Circadian", "price": "$199", "img": "https://m.media-amazon.com/images/I/61H2E7E6JxL._AC_SL1500_.jpg", "affiliate": "https://www.philips-hue.com/", "tagline": "Circadian lighting", "description": "Smart lights that adjust color/brightness to support circadian rhythm.", "specs": ["Smart lighting"], "pros": ["Supports sleep"], "cons": ["Requires ecosystem"]}, {"id": "wellness-04", "category": "wellness", "title": "Bose Sleepbuds II", "price": "$249", "img": "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/products/sleepbuds-ii/product_silo_images/sleepbuds_ii_triple_black_EC_hero.png/_jcr_content/renditions/cq5dam.web.320.320.png", "affiliate": "https://www.bose.com/", "tagline": "Noise-masking sleep earbuds", "description": "Designed to mask environmental noise with soothing sounds.", "specs": ["Noise masking"], "pros": ["Comfortable"], "cons": ["No active audio playback"]}, {"id": "wellness-05", "category": "wellness", "title": "Saje Aroma Diffuser", "price": "$79", "img": "https://m.media-amazon.com/images/I/61L4YdQkYvL._AC_SL1500_.jpg", "affiliate": "https://www.saje.com/", "tagline": "Aromatherapy diffuser", "description": "Ultrasonic diffuser to disperse essential oils for relaxation.", "specs": ["Ultrasonic", "Auto-off"], "pros": ["Pleasant scents"], "cons": ["Requires oils"]}, {"id": "wellness-06", "category": "wellness", "title": "Sonicare Toothbrush", "price": "$89", "img": "https://m.media-amazon.com/images/I/61ZO8qk1C+L._AC_SL1500_.jpg", "affiliate": "https://www.usa.philips.com/", "tagline": "Oral health electric toothbrush", "description": "High-frequency brush for more effective cleaning.", "specs": ["Sonic cleaning"], "pros": ["Improves oral health"], "cons": ["Replacement heads"]}, {"id": "wellness-07", "category": "wellness", "title": "Lumie Sunrise Alarm", "price": "$149", "img": "https://m.media-amazon.com/images/I/71fYpJkC0OL._AC_SL1500_.jpg", "affiliate": "https://www.lumie.com/", "tagline": "Light therapy alarm clock", "description": "Simulates sunrise to support wake routines and mood.", "specs": ["Light therapy"], "pros": ["Natural wake"], "cons": ["Pricey"]}, {"id": "wellness-08", "category": "wellness", "title": "Nima Gluten Sensor", "price": "$199", "img": "https://m.media-amazon.com/images/I/61W8H1J7z2L._AC_SL1500_.jpg", "affiliate": "https://www.joinnima.com/", "tagline": "Portable food tester", "description": "Quickly detects gluten presence in food samples.", "specs": ["Portable", "Fast"], "pros": ["Useful for celiac"], "cons": ["Consumable tests"]}, {"id": "wellness-09", "category": "wellness", "title": "Beurer Foot Massager", "price": "$129", "img": "https://m.media-amazon.com/images/I/71Y1aK3Z5sL._AC_SL1500_.jpg", "affiliate": "https://www.beurer.com/", "tagline": "Foot massager", "description": "Targets foot tension and helps circulation.", "specs": ["Multiple modes"], "pros": ["Relaxing"], "cons": ["Bulky"]}, {"id": "wellness-10", "category": "wellness", "title": "Blue Light Blocking Glasses", "price": "$29", "img": "https://m.media-amazon.com/images/I/61N5kZkYm2L._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/", "tagline": "Eye strain reduction glasses", "description": "Reduce blue light exposure from screens to help sleep and comfort.", "specs": ["Blue light filter"], "pros": ["Affordable"], "cons": ["Effectiveness varies"]}, {"id": "performance-01", "category": "performance", "title": "Polar H10", "price": "$89", "img": "https://m.media-amazon.com/images/I/61xN4QCy9PL._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B01N3LXYNP", "tagline": "Chest strap HR monitor", "description": "Highly accurate HR chest strap for training and lab-grade data.", "specs": ["Bluetooth/ANT+"], "pros": ["Accurate"], "cons": ["Comfort"]}, {"id": "performance-02", "category": "performance", "title": "Garmin HRM-Pro Plus", "price": "$149", "img": "https://m.media-amazon.com/images/I/61p3Ydz0pXL._AC_SL1500_.jpg", "affiliate": "https://www.garmin.com/", "tagline": "Advanced chest strap", "description": "Stores data and broadcasts to multiple devices simultaneously.", "specs": ["Memory", "ANT+", "Bluetooth"], "pros": ["Multi-protocol"], "cons": ["Price"]}, {"id": "performance-03", "category": "performance", "title": "Stryd Pod", "price": "$299", "img": "https://m.media-amazon.com/images/I/71q3xkD9FCL._AC_SL1500_.jpg", "affiliate": "https://www.stryd.com/", "tagline": "Running power meter", "description": "Provides power metric for running to guide pacing and training.", "specs": ["Running power"], "pros": ["Unique metric"], "cons": ["Learning curve"]}, {"id": "performance-04", "category": "performance", "title": "Wahoo TICKR X", "price": "$79", "img": "https://m.media-amazon.com/images/I/61dz7oF2KSL._AC_SL1500_.jpg", "affiliate": "https://www.wahoofitness.com/", "tagline": "Heart rate & motion strap", "description": "Tracks HR, cadence and indoor run metrics.", "specs": ["Motion tracking"], "pros": ["Versatile"], "cons": ["Strap comfort"]}, {"id": "performance-05", "category": "performance", "title": "Garmin Edge 840", "price": "$399", "img": "https://m.media-amazon.com/images/I/61jJ2M3Wf5L._AC_SL1500_.jpg", "affiliate": "https://www.amazon.com/dp/B0BWLZB3RH", "tagline": "Cycling computer", "description": "Advanced navigation, power metrics and performance analysis.", "specs": ["Navigation", "Power meter"], "pros": ["Pro features"], "cons": ["Cost"]}, {"id": "performance-06", "category": "performance", "title": "Wattbike AtomX", "price": "$1999", "img": "https://m.media-amazon.com/images/I/61A3e8Yx5LL._AC_SL1500_.jpg", "affiliate": "https://www.wattbike.com/", "tagline": "Smart indoor bike", "description": "Connected indoor training with precise power measurement.", "specs": ["Power accuracy"], "pros": ["Stable platform"], "cons": ["Price"]}, {"id": "performance-07", "category": "performance", "title": "Stages Power Meter", "price": "$799", "img": "https://m.media-amazon.com/images/I/71qQ3b9wvLL._AC_SL1500_.jpg", "affiliate": "https://www.stagescycling.com/", "tagline": "Cycling power meter", "description": "Accurate crank-based power measurement for cyclists.", "specs": ["Power meter"], "pros": ["Reliability"], "cons": ["Cost"]}, {"id": "performance-08", "category": "performance", "title": "Form Swim Goggles", "price": "$249", "img": "https://m.media-amazon.com/images/I/61riWfP2fYL._AC_SL1500_.jpg", "affiliate": "https://www.form.com/", "tagline": "AR swim goggles", "description": "Real-time swim metrics displayed in-goggle for swimmers.", "specs": ["AR display"], "pros": ["Real-time metrics"], "cons": ["Battery life"]}, {"id": "performance-09", "category": "performance", "title": "Coros Vertix 2", "price": "$699", "img": "https://m.media-amazon.com/images/I/71kMdm42H8L._AC_SL1500_.jpg", "affiliate": "https://www.coros.com/", "tagline": "Adventure GPS watch", "description": "Dual GNSS positioning and ultra-long battery life for explorers.", "specs": ["Dual GNSS", "60-day battery"], "pros": ["Battery life"], "cons": ["Complex UI"]}, {"id": "performance-10", "category": "performance", "title": "Stryd Plus", "price": "$349", "img": "https://m.media-amazon.com/images/I/61u4zq0P7tL._AC_SL1500_.jpg", "affiliate": "https://www.stryd.com/", "tagline": "Running power pod (latest)", "description": "Improved algorithms for running power and metrics.", "specs": ["Improved power"], "pros": ["Accurate"], "cons": ["Cost"]}]`);

const IconBubble = ({ x, y, size, icon, delay }: any) => (
  <motion.div
    initial={{ y: -50, opacity: 0 }}
    animate={{ y: [ -10, 10, -10 ], opacity: [0.8, 1, 0.8] }}
    transition={{ repeat: Infinity, duration: 6 + Math.random() * 4, delay }}
    style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, width: size, height: size, borderRadius: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 18px rgba(2,6,23,0.08)', background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(59,130,246,0.06))' }}
  >
    <div className="bubble-icon" style={{ fontSize: Math.max(14, size * 0.14) }}>{icon}</div>
  </motion.div>
);

const Card = ({ children }: any) => <div className="p-4 bg-white rounded-2xl shadow-sm">{children}</div>;

function ProductCard({ p, onQuick, onCompare }: any) {
  return (
    <Card>
      <img src={p.img} alt={p.title} className="h-40 w-full object-contain rounded-lg" />
      <div className="mt-3 font-semibold text-sm">{p.title}</div>
      <div className="text-xs text-slate-500">{p.tagline}</div>
      <div className="text-sm font-bold mt-1">{p.price}</div>
      <div className="mt-3 flex gap-2">
        <a className="flex-1 text-center px-3 py-2 rounded-2xl bg-green-600 text-white text-sm" href={p.affiliate} target="_blank" rel="noreferrer">Buy • {p.price}</a>
        <button onClick={() => onQuick(p)} className="px-3 py-2 rounded-2xl border text-sm">View</button>
        <button onClick={() => onCompare(p)} className="px-3 py-2 rounded-2xl border text-sm">Compare</button>
      </div>
    </Card>
  );
}

export default function App() {
  const [active, setActive] = useState<string | null>(null);
  const [quick, setQuick] = useState<any>(null);
  const [comparePrimary, setComparePrimary] = useState<any>(null);
  const [compareList, setCompareList] = useState<any[]>([]);

  const visible = active ? PRODUCTS.filter(x => x.category === active) : [];

  function handleCompare(p: any) {
    if (!comparePrimary) { setComparePrimary(p); setCompareList([]); return; }
    if (comparePrimary.id === p.id) { setComparePrimary(null); setCompareList([]); return; }
    if (compareList.find(x => x.id === p.id)) { setCompareList(prev => prev.filter(x => x.id !== p.id)); return; }
    if (compareList.length < 2) setCompareList(prev => [...prev, p]);
    else setCompareList(prev => [prev[1], p]);
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <IconBubble x={5} y={10} size={80} icon={'💻'} delay={0} />
        <IconBubble x={20} y={30} size={60} icon={'🧬'} delay={1} />
        <IconBubble x={80} y={20} size={70} icon={'🩺'} delay={2} />
        <IconBubble x={60} y={60} size={90} icon={'🔬'} delay={0.5} />
        <IconBubble x={40} y={80} size={50} icon={'❤️'} delay={1.5} />
      </div>

      <header className="sticky top-0 bg-white/90 backdrop-blur-sm z-30 border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white flex items-center justify-center font-bold">MT</div>
            <div>
              <div className="font-bold text-lg">MedTech Central</div>
              <div className="text-xs text-slate-500">Curated MedTech & Affiliate Picks</div>
            </div>
          </div>
          <nav className="flex gap-3">
            <button onClick={() => setActive(null)} className="px-3 py-2 rounded-2xl hover:bg-slate-100">Home</button>
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setActive(c.id)} className="px-3 py-2 rounded-2xl hover:bg-slate-100">{c.name}</button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 relative z-10">
        {!active && (
          <section className="text-center mb-8">
            <h1 className="text-4xl font-extrabold">Explore the Future of <span className="text-green-600">Medical Technology</span></h1>
            <p className="mt-2 text-slate-600">Fitness • Sleep • Recovery • Wellness • Diagnostics • Performance</p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              {CATEGORIES.map(c => (
                <button key={c.id} onClick={() => setActive(c.id)} className="px-4 py-2 bg-white rounded-2xl shadow-sm">{c.icon} {c.name}</button>
              ))}
            </div>
          </section>
        )}

        {active && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{CATEGORIES.find(x=>x.id===active)?.name} Products</h2>
              <button onClick={() => setActive(null)} className="px-3 py-2 rounded-2xl bg-slate-100">← Back</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {visible.map(p => (
                <ProductCard key={p.id} p={p} onQuick={setQuick} onCompare={handleCompare} />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Quick view modal */}
      {quick && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-6 max-w-3xl w-full">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-bold text-xl">{quick.title}</div>
                <div className="text-sm text-slate-500">{quick.tagline}</div>
                <div className="text-sm font-bold mt-2">{quick.price}</div>
              </div>
              <button onClick={() => setQuick(null)} className="text-slate-500">✖</button>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <img src={quick.img} alt={quick.title} className="w-full h-64 object-contain rounded-lg" />
              <div>
                <p className="text-sm">{quick.description}</p>
                <h4 className="mt-3 font-semibold">Key Specs</h4>
                <ul className="list-disc pl-5 text-sm mt-2">{quick.specs?.map((s,i)=>(<li key={i}>{s}</li>))}</ul>
                <h4 className="mt-3 font-semibold">Benefits</h4>
                <ul className="text-sm mt-2">{(quick.pros||[]).map((p,i)=>(<li key={i}>✅ {p}</li>))}</ul>
                <h4 className="mt-2 font-semibold">Considerations</h4>
                <ul className="text-sm mt-2">{(quick.cons||[]).map((c,i)=>(<li key={i}>❌ {c}</li>))}</ul>
                <div className="mt-4 flex gap-2">
                  <a href={quick.affiliate} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-2xl bg-green-600 text-white">Buy • {quick.price}</a>
                  <button onClick={() => handleCompare(quick)} className="px-4 py-2 rounded-2xl border">Compare</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comparison modal */}
      {comparePrimary && (
        <div className="fixed inset-0 bg-black/30 z-40 flex items-start justify-center p-6 overflow-auto">
          <div className="bg-white rounded-2xl p-6 max-w-6xl w-full">
            <div className="flex justify-between items-center">
              <h3 className="font-bold">Compare Products</h3>
              <button onClick={() => {setComparePrimary(null); setCompareList([]);}}>Close</button>
            </div>
            <div className="mt-4 grid" style={{gridTemplateColumns: `repeat(${1 + compareList.length}, minmax(220px, 1fr))`, gap: '1rem'}}>
              {[comparePrimary, ...compareList].map(it => (
                <div key={it.id} className="rounded-2xl border p-4">
                  <img src={it.img} alt={it.title} className="w-full h-36 object-contain rounded-md mb-3" />
                  <div className="font-semibold">{it.title}</div>
                  <div className="text-xs text-slate-500">{it.tagline}</div>
                  <div className="text-sm font-bold mt-1">{it.price}</div>
                  <h4 className="mt-2 font-medium">Specs</h4>
                  <ul className="text-xs mt-2 list-disc pl-4">{it.specs?.map((s,i)=>(<li key={i}>{s}</li>))}</ul>
                  <h4 className="mt-2 font-medium text-green-600">Pros</h4>
                  {(it.pros||[]).map((p,i)=>(<div key={i} className="text-xs">✅ {p}</div>))}
                  <h4 className="mt-2 font-medium text-red-600">Cons</h4>
                  {(it.cons||[]).map((c,i)=>(<div key={i} className="text-xs">❌ {c}</div>))}
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => setQuick(it)} className="px-3 py-2 rounded-2xl border text-sm">View Product</button>
                    <a href={it.affiliate} target="_blank" rel="noreferrer" className="inline-block mt-3 px-3 py-2 rounded-2xl bg-blue-600 text-white text-sm">Buy • {it.price}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <footer className="mt-12 bg-white border-t py-6 relative z-10">
        <div className="max-w-7xl mx-auto text-sm text-slate-600 px-4">Affiliate Disclaimer: This site contains affiliate links. We may earn a commission at no extra cost to you.</div>
      </footer>
    </div>
  );
}
