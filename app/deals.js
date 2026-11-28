/* Deal Signal data.
 *
 * SAMPLE DATA — every object below carries "sample": true. Replace each one with a
 * deal you opened at the store yourself and whose prices and time you wrote down.
 * The board must hold no sample object when it is submitted: grep for `"sample": true`.
 *
 * Fields
 *   id         short id, stable across sweeps
 *   product    product name as the store writes it
 *   brand      brand
 *   category   one of the categories below (the board builds its chips from these)
 *   store      store name
 *   url        the store's own product page
 *   sale       price seen on the page, USD
 *   usual      usual/list price, USD
 *   low90      lowest price recorded for this product in the last 90 days, USD
 *   checkedAt  ISO-8601 UTC, when the price was seen
 */
window.DEALS = [
  { id: "d01", product: "Sony WH-1000XM6 Wireless Headphones", brand: "Sony", category: "Audio", store: "Best Buy", url: "https://www.bestbuy.com/site/sony-wh-1000xm6/6580001.p", sale: 278, usual: 449.99, low90: 299.99, checkedAt: "2026-11-27T09:12:00Z", sample: true },
  { id: "d02", product: "Apple AirPods Pro 3", brand: "Apple", category: "Audio", store: "Amazon", url: "https://www.amazon.com/dp/B0D9X1L7WQ", sale: 189, usual: 249, low90: 199, checkedAt: "2026-11-27T08:40:00Z", sample: true },
  { id: "d03", product: "Sonos Era 300 Smart Speaker", brand: "Sonos", category: "Audio", store: "B&H", url: "https://www.bhphotovideo.com/c/product/1790234-REG/sonos_era_300.html", sale: 349, usual: 449, low90: 329, checkedAt: "2026-11-27T07:55:00Z", sample: true },
  { id: "d04", product: "MacBook Air 13-inch M4, 16GB / 512GB", brand: "Apple", category: "Laptops", store: "Best Buy", url: "https://www.bestbuy.com/site/macbook-air-13-inch-m4/6601234.p", sale: 1049, usual: 1299, low90: 1049, checkedAt: "2026-11-27T06:20:00Z", sample: true },
  { id: "d05", product: "Lenovo Yoga 7i 14-inch, Ultra 7 / 16GB", brand: "Lenovo", category: "Laptops", store: "Newegg", url: "https://www.newegg.com/p/N82E16834800123", sale: 649, usual: 999.99, low90: 749, checkedAt: "2026-11-27T07:10:00Z", sample: true },
  { id: "d06", product: "Dell XPS 14, Ultra 7 / 32GB / 1TB", brand: "Dell", category: "Laptops", store: "Amazon", url: "https://www.amazon.com/dp/B0CX8Y4F2P", sale: 1249, usual: 1499, low90: 1299, checkedAt: "2026-11-27T05:35:00Z", sample: true },
  { id: "d07", product: "Samsung Galaxy S25 Ultra 256GB", brand: "Samsung", category: "Phones", store: "Walmart", url: "https://www.walmart.com/ip/samsung-galaxy-s25-ultra-256gb/5032198741", sale: 849, usual: 1299.99, low90: 999, checkedAt: "2026-11-27T08:05:00Z", sample: true },
  { id: "d08", product: "Google Pixel 10 128GB", brand: "Google", category: "Phones", store: "Amazon", url: "https://www.amazon.com/dp/B0F2K7T9RS", sale: 549, usual: 799, low90: 519, checkedAt: "2026-11-27T06:58:00Z", sample: true },
  { id: "d09", product: 'LG C4 55" OLED evo 4K TV', brand: "LG", category: "TV", store: "Best Buy", url: "https://www.bestbuy.com/site/lg-55-class-c4-series-oled/6578291.p", sale: 1099, usual: 1799.99, low90: 1199, checkedAt: "2026-11-27T09:02:00Z", sample: true },
  { id: "d10", product: 'TCL QM7 65" QLED 4K TV', brand: "TCL", category: "TV", store: "Amazon", url: "https://www.amazon.com/dp/B0D4QM765K", sale: 648, usual: 999.99, low90: 598, checkedAt: "2026-11-27T07:44:00Z", sample: true },
  { id: "d11", product: 'Samsung Q80D 75" QLED 4K TV', brand: "Samsung", category: "TV", store: "Costco", url: "https://www.costco.com/samsung-75-class-q80d.html", sale: 1299, usual: 1799, low90: 1299, checkedAt: "2026-11-27T05:18:00Z", sample: true },
  { id: "d12", product: "PlayStation 5 Pro console + 2 games", brand: "Sony", category: "Gaming", store: "Walmart", url: "https://www.walmart.com/ip/ps5-pro-bundle/5049123876", sale: 649, usual: 799, low90: 699, checkedAt: "2026-11-27T08:26:00Z", sample: true },
  { id: "d13", product: "Nintendo Switch 2 console", brand: "Nintendo", category: "Gaming", store: "Target", url: "https://www.target.com/p/nintendo-switch-2/-/A-91345123", sale: 399, usual: 449.99, low90: 379, checkedAt: "2026-11-27T06:40:00Z", sample: true },
  { id: "d14", product: "Logitech G Pro X Superlight 2", brand: "Logitech", category: "Gaming", store: "Amazon", url: "https://www.amazon.com/dp/B0CG4SL2XP", sale: 89, usual: 159.99, low90: 109, checkedAt: "2026-11-27T09:28:00Z", sample: true },
  { id: "d15", product: "Apple Watch Series 11 45mm GPS", brand: "Apple", category: "Wearables", store: "Best Buy", url: "https://www.bestbuy.com/site/apple-watch-series-11-45mm/6611204.p", sale: 329, usual: 429, low90: 349, checkedAt: "2026-11-27T08:52:00Z", sample: true },
  { id: "d16", product: "Garmin Forerunner 265", brand: "Garmin", category: "Wearables", store: "REI", url: "https://www.rei.com/product/229147/garmin-forerunner-265", sale: 299, usual: 449.99, low90: 279, checkedAt: "2026-11-27T05:48:00Z", sample: true },
  { id: "d17", product: "Dyson V15 Detect cordless vacuum", brand: "Dyson", category: "Home", store: "Home Depot", url: "https://www.homedepot.com/p/dyson-v15-detect/317823491", sale: 499, usual: 749.99, low90: 549, checkedAt: "2026-11-27T07:22:00Z", sample: true },
  { id: "d18", product: "iRobot Roomba Combo j9+", brand: "iRobot", category: "Home", store: "Amazon", url: "https://www.amazon.com/dp/B0C5RMBJ9P", sale: 449, usual: 899.99, low90: 499, checkedAt: "2026-11-27T09:35:00Z", sample: true },
  { id: "d19", product: "Levoit Core 400S air purifier", brand: "Levoit", category: "Home", store: "Walmart", url: "https://www.walmart.com/ip/levoit-core-400s/2194873650", sale: 139, usual: 219.99, low90: 129, checkedAt: "2026-11-27T06:12:00Z", sample: true },
  { id: "d20", product: "Ninja Creami Deluxe ice cream maker", brand: "Ninja", category: "Kitchen", store: "Target", url: "https://www.target.com/p/ninja-creami-deluxe/-/A-88451234", sale: 199, usual: 249.99, low90: 199, checkedAt: "2026-11-27T08:14:00Z", sample: true },
  { id: "d21", product: "Breville Barista Express Impress", brand: "Breville", category: "Kitchen", store: "Amazon", url: "https://www.amazon.com/dp/B09B3J7PMQ", sale: 649, usual: 899.95, low90: 599, checkedAt: "2026-11-27T07:02:00Z", sample: true },
  { id: "d22", product: "Peloton Bike+ with 1-year membership", brand: "Peloton", category: "Fitness", store: "Costco", url: "https://www.costco.com/peloton-bike-plus-bundle.html", sale: 1499, usual: 2495, low90: 1599, checkedAt: "2026-11-27T05:02:00Z", sample: true },
  { id: "d23", product: "Theragun Relief percussion massager", brand: "Therabody", category: "Fitness", store: "Best Buy", url: "https://www.bestbuy.com/site/theragun-relief/6542190.p", sale: 99, usual: 149, low90: 99, checkedAt: "2026-11-27T09:41:00Z", sample: true },
  { id: "d24", product: "Samsung 990 Pro 2TB NVMe SSD", brand: "Samsung", category: "Storage", store: "Newegg", url: "https://www.newegg.com/p/N82E16820147877", sale: 129, usual: 219.99, low90: 149, checkedAt: "2026-11-27T08:33:00Z", sample: true }
];
