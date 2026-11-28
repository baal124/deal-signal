/* Deal Signal data — the real sweep of 2026-11-28.
 *
 * Every object below is a deal that was opened on the store's own product
 * page during the sweep; the prices are the prices that page showed and
 * checkedAt is when it was opened (ISO-8601 UTC). No sample objects.
 *
 * Fields
 *   id         short id, stable across sweeps
 *   product    product name as the store writes it
 *   brand      brand
 *   category   category (the board builds its chips from these)
 *   store      store name
 *   url        the store's own product page, no affiliate tag added
 *   sale       price seen on the page, USD
 *   usual      usual/list price the page shows or crosses out, USD
 *   low90      lowest price recorded for this product in the last 90 days, USD
 *   checkedAt  ISO-8601 UTC, when the price was seen
 * The per-deal evidence (page opened, price seen, 90-day-low basis) is in
 * ../evidence.md.
 */
window.DEALS = [
  { id: "uncharted-legacy-of-thieves", product: "UNCHARTED: Legacy of Thieves Collection (PC, Steam key)", brand: "Sony", category: "Gaming", store: "Loaded", url: "https://www.loaded.com/uncharted-legacy-of-thieves-collection-pc-steam", sale: 13.29, usual: 49.99, low90: 13.29, checkedAt: "2026-11-28T13:20:00Z" },
  { id: "acuvue-oasys-12-pack", product: "Acuvue Oasys Contact Lenses, 12 pack", brand: "Acuvue", category: "Health", store: "EZContacts", url: "https://www.ezcontacts.com/product/contact-lenses/510921", sale: 49.95, usual: 125.00, low90: 49.95, checkedAt: "2026-11-28T13:20:00Z" },
  { id: "cyberpunk-2077", product: "Cyberpunk 2077 (PC)", brand: "CD Projekt Red", category: "Gaming", store: "Steam", url: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/", sale: 17.99, usual: 59.99, low90: 17.99, checkedAt: "2026-11-28T13:24:00Z" },
  { id: "hisense-98-qd5", product: "Hisense 98\" Class QD5 Hi-QLED 4K Smart Fire TV (98QD5SF)", brand: "Hisense", category: "TVs", store: "Best Buy", url: "https://www.bestbuy.com/product/hisense-98-class-qd5-hi-qled-series-4k-uhd-smart-fire-tv-2026/J3Z9Z42FS4/sku/6685580", sale: 799.99, usual: 2499.99, low90: 799.99, checkedAt: "2026-11-28T13:21:00Z" },
  { id: "lg-c6-oled-55", product: "LG 55\" Class C6 OLED evo AI 4K Smart TV (OLED55C6PUA)", brand: "LG", category: "TVs", store: "Best Buy", url: "https://www.bestbuy.com/product/lg-55-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKKP3/sku/6673121", sale: 999.99, usual: 1999.99, low90: 999.99, checkedAt: "2026-11-28T13:24:00Z" },
  { id: "husky-310-piece-tool-set", product: "Husky 310-Piece SAE/Metric Mechanics Tool Set with Tool Box (H310MTS)", brand: "Husky", category: "Tools", store: "Home Depot", url: "https://www.homedepot.com/p/Husky-310-Piece-SAE-Metric-Mechanics-Tool-Set-with-Tool-Box-H310MTS/341370940", sale: 99.00, usual: 199.00, low90: 99.00, checkedAt: "2026-11-28T13:25:00Z" },
  { id: "moto-g-stylus-2025", product: "Motorola moto g stylus 2025, 256GB (Unlocked), Gibraltar Sea", brand: "Motorola", category: "Phones", store: "Best Buy", url: "https://www.bestbuy.com/product/motorola-moto-g-stylus-2025-256gb-unlocked-pantone-gibraltar-sea/J39QWYQC6X/sku/6617940", sale: 199.99, usual: 399.99, low90: 199.99, checkedAt: "2026-11-28T13:22:00Z" },
  { id: "frisco-gingerbread-plush", product: "Frisco Holiday Gingerbread Man & Bear Plush Squeaky Dog Toy, 2 count", brand: "Frisco", category: "Pets", store: "Chewy", url: "https://www.chewy.com/frisco-holiday-gingerbread-plush/dp/1672830", sale: 5.00, usual: 9.99, low90: 5.00, checkedAt: "2026-11-28T13:22:00Z" },
  { id: "lenovo-idea-tab-11", product: "Lenovo Idea Tab 11\" Tablet (ZAFR0928US)", brand: "Lenovo", category: "Tablets", store: "Lenovo", url: "https://www.lenovo.com/us/en/p/tablets/android-tablets/idea-tab-series/lenovo-idea-tab/zafr0928us", sale: 169.99, usual: 339.99, low90: 152.99, checkedAt: "2026-11-28T13:18:00Z" },
  { id: "airpods-pro-3", product: "Apple AirPods Pro 3, Wireless Noise Cancelling Earbuds", brand: "Apple", category: "Audio", store: "Best Buy", url: "https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F", sale: 149.99, usual: 249.99, low90: 149.99, checkedAt: "2026-11-28T13:25:00Z" },
  { id: "baldurs-gate-3", product: "Baldur's Gate 3 (PC)", brand: "Larian Studios", category: "Gaming", store: "Steam", url: "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/", sale: 41.99, usual: 59.99, low90: 41.99, checkedAt: "2026-11-28T13:26:00Z" },
  { id: "nest-thermostat-snow", product: "Google Nest Thermostat, Programmable Wi-Fi, Snow", brand: "Google", category: "Smart Home", store: "Best Buy", url: "https://www.bestbuy.com/product/google-nest-thermostat-programmable-wi-fi-smart-thermostat-snow/JJ8T5C793V/sku/6427015", sale: 89.99, usual: 129.99, low90: 89.99, checkedAt: "2026-11-28T13:26:00Z" },
  { id: "dell-xps-13", product: "Dell XPS 13 Laptop, Intel Core 5 320, 8GB, 256GB SSD, Sky", brand: "Dell", category: "Laptops", store: "Dell", url: "https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260/dx13260_fixed_61", sale: 549.99, usual: 749.99, low90: 549.99, checkedAt: "2026-11-28T13:22:00Z" },
  { id: "apple-watch-series-12", product: "Apple Watch Series 12 (GPS) 42mm Aluminum Case with Sport Band", brand: "Apple", category: "Wearables", store: "Costco", url: "https://www.costco.com/p/-/apple-watch-series-12-gps-42mm-case-with-sport-band-size-sm-hypertension-notifications-sleep-score-advanced-workout-metrics/4000444356", sale: 299.99, usual: 399.00, low90: 299.99, checkedAt: "2026-11-28T13:19:00Z" },
  { id: "sony-wh-1000xm6", product: "Sony WH-1000XM6 Wireless Noise Cancelling Headphones, Black", brand: "Sony", category: "Audio", store: "Best Buy", url: "https://www.bestbuy.com/product/sony-wh-1000xm6-best-wireless-noise-cancelling-headphones-black/J7XSRH5RCF/sku/6620467", sale: 348.00, usual: 458.00, low90: 348.00, checkedAt: "2026-11-28T13:23:00Z" },
  { id: "apple-watch-ultra-4", product: "Apple Watch Ultra 4 (GPS + Cellular) 49mm Natural Titanium, M/L", brand: "Apple", category: "Wearables", store: "Costco", url: "https://www.costco.com/p/-/apple-watch-ultra-4-gps-cellular-49mm-natural-titanium-case-with-5g-and-satellite-communications-size-ml/4000444342", sale: 649.99, usual: 799.00, low90: 649.99, checkedAt: "2026-11-28T13:19:00Z" },
  { id: "macbook-air-13-m5", product: "Apple MacBook Air 13\" Laptop, M5, 16GB Memory, 512GB SSD, Midnight", brand: "Apple", category: "Laptops", store: "Best Buy", url: "https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-midnight/JJGCQLKXL7/sku/6397846", sale: 1049.00, usual: 1299.00, low90: 999.00, checkedAt: "2026-11-28T13:24:00Z" },
  { id: "ninja-luxe-cafe-premier", product: "Ninja Luxe Café Premier 3-in-1 Espresso, Coffee & Cold Brew Machine (ES601)", brand: "Ninja", category: "Kitchen", store: "Best Buy", url: "https://www.bestbuy.com/product/ninja-luxe-cafe-premier-series-3-in-1-espresso-coffee-and-cold-brew-machine-with-grinder-and-scale-and-hands-free-frother-stainless-steel/6582908", sale: 499.99, usual: 599.99, low90: 499.99, checkedAt: "2026-11-28T13:25:00Z" },
  { id: "meta-quest-3s-128", product: "Meta Quest 3S 128GB VR Headset with GOLF+ Bundle, White", brand: "Meta", category: "Gaming", store: "Best Buy", url: "https://www.bestbuy.com/product/meta-quest-3s-128gb--virtual-reality-vr-headset-includes-golf--tpc-sawgrass-course-and-1800-in-game-credits-white/J3LHRV8HL7/sku/6622623", sale: 297.49, usual: 349.99, low90: 297.49, checkedAt: "2026-11-28T13:25:00Z" },
  { id: "ipad-mini-a20-pro", product: "Apple iPad mini (A20 Pro) Wi-Fi 128GB with 1-Year AppleCare+ Included", brand: "Apple", category: "Tablets", store: "Costco", url: "https://www.costco.com/ipad%c2%a0mini-wi%e2%80%91fi-128gb-with-standard-glass%2c-1-year-applecare%2b-included.product.4201059902.html", sale: 599.99, usual: 699.00, low90: 599.99, checkedAt: "2026-11-28T13:21:00Z" },
  { id: "logitech-mx-master-4", product: "Logitech MX Master 4 Wireless Bluetooth Mouse, Black", brand: "Logitech", category: "Accessories", store: "Best Buy", url: "https://www.bestbuy.com/product/logitech-mx-master-4-wireless-bluetooth-mouse-ergo-haptic-feedback-custom-vibration-wireless-black/J7H7ZYLG7V/sku/12236401", sale: 109.99, usual: 119.99, low90: 89.99, checkedAt: "2026-11-28T13:26:00Z" }
];
