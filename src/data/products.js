const phoneImage = "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80";
const samsungImage = "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80";
const laptopImage = "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80";
const accessoryImage = "https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=900&q=80";

const iphoneNames = [
  "iPhone X", "iPhone XR", "iPhone XS", "iPhone XS Max", "iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max",
  "iPhone SE", "iPhone 12", "iPhone 12 Mini", "iPhone 12 Pro", "iPhone 12 Pro Max", "iPhone 13", "iPhone 13 Mini",
  "iPhone 13 Pro", "iPhone 13 Pro Max", "iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro", "iPhone 14 Pro Max",
  "iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max", "iPhone 16", "iPhone 16 Plus",
  "iPhone 16 Pro", "iPhone 16 Pro Max",
];

const samsungNames = [
  "Samsung S21", "Samsung S22", "Samsung S23", "Samsung S24", "Samsung S25", "Samsung Fold 5",
  "Samsung Fold 6", "Samsung Flip 5", "Samsung Flip 6",
];

const laptopNames = [
  "MacBook Air M2", "MacBook Pro M3", "HP Spectre x360", "HP EliteBook 840", "Dell XPS 13",
  "Dell Latitude 7420", "Lenovo ThinkPad X1", "Lenovo Yoga 7", "Asus ZenBook 14", "Acer Swift Go",
];

const accessoryNames = [
  "20W USB-C Charger", "MagSafe Power Bank", "AirPods Pro", "Studio Headphones", "Apple Watch Series 9",
  "Clear MagSafe Case", "Tempered Screen Protector", "Bluetooth Speaker", "Gaming Controller", "USB-C Hub",
];

const colors = ["Black", "White", "Blue", "Silver", "Gold", "Graphite", "Natural Titanium"];
const storages = ["64GB", "128GB", "256GB", "512GB", "1TB"];
const rams = ["4GB", "6GB", "8GB", "12GB", "16GB"];
const conditions = ["Brand New", "UK Used", "Open Box", "Certified Pre-Owned"];

const priceFor = (index, base, step) => base + index * step + (index % 3) * 25000;

const makeProduct = ({ name, brand, category, index, base, step, image }) => ({
  id: `${category}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  name,
  brand,
  category,
  storage: storages[index % storages.length],
  ram: category === "Laptops" ? rams[(index + 2) % rams.length] : rams[index % 3],
  condition: conditions[index % conditions.length],
  batteryHealth: brand === "Apple" && category === "iPhones" ? `${86 + (index % 14)}%` : "N/A",
  color: colors[index % colors.length],
  price: priceFor(index, base, step),
  oldPrice: priceFor(index, base, step) + 55000 + index * 7000,
  rating: Number((4.3 + (index % 7) / 10).toFixed(1)),
  reviews: 24 + index * 5,
  stock: index % 6 === 0 ? 3 : 8 + index,
  badge: index % 4 === 0 ? "Hot Deal" : index % 5 === 0 ? "New" : "Save",
  image,
  gallery: [image, accessoryImage, laptopImage],
  features: [
    "Warranty available",
    "Clean verified device",
    "Nationwide delivery",
    "WhatsApp support",
  ],
  specs: {
    Processor: category === "Laptops" ? "Intel Core i7 / Apple Silicon" : "Flagship mobile chipset",
    Display: category === "Accessories" ? "Premium finish" : "OLED / Retina quality display",
    Warranty: "7 to 365 days depending on item",
    Included: "Device, receipt, and support",
  },
});

export const products = [
  ...iphoneNames.map((name, index) => makeProduct({ name, brand: "Apple", category: "iPhones", index, base: 185000, step: 68000, image: phoneImage })),
  ...samsungNames.map((name, index) => makeProduct({ name, brand: "Samsung", category: "Samsung", index, base: 260000, step: 115000, image: samsungImage })),
  ...laptopNames.map((name, index) => makeProduct({ name, brand: name.split(" ")[0], category: "Laptops", index, base: 420000, step: 125000, image: laptopImage })),
  ...accessoryNames.map((name, index) => makeProduct({ name, brand: "SO TECH", category: "Accessories", index, base: 12000, step: 21000, image: accessoryImage })),
];

export const getProductById = (id) => products.find((product) => product.id === id);
export const getProductsByCategory = (category) => products.filter((product) => product.category === category);
export const bestSellers = products.filter((product) => product.rating >= 4.7).slice(0, 8);
export const latestArrivals = products.slice(-10).reverse();
export const deals = products.filter((product) => product.badge === "Hot Deal" || product.oldPrice - product.price > 100000);
