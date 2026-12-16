/* =========================================================
   NEW ZAM ZAM SWEET & BAKERY — products.js
   Central product catalogue. Edit this file to add, remove
   or update products without touching any other code.
   ========================================================= */

window.SHOP_INFO = {
  name: 'New Zam Zam Sweet & Bakery',
  phoneDisplay: '+91 98395 02582',
  phoneIntl: '919839502582',          // WhatsApp / tel (no +)
  addressLines: [
    'Shop No. 9, Madni State,',
    'Sonapur, Bhandup West,',
    'Mumbai, Maharashtra 400078'
  ],
  hours: 'Every day: 7:00 AM – 11:00 PM'
};

/*
 * HOW TO EDIT PRODUCTS
 * --------------------
 * - To confirm a real price:      set  price: 480   (a number)
 *                                 and  priceUnit: 'per kg'
 * - To mark an item in stock:     set  available: true
 * - To hide an item temporarily:  set  visible: false
 * - To remove a demo item:        delete its whole { ... } block.
 * - Demo photos may not depict the exact listed product. Replace their paths
 *   with shop photos before launch; see
 *   assets/images/CREDITS.txt for the demo image sources and licenses.
 *
 * Every item below is a DEMO listing suggested for the catalogue.
 * Availability and prices must be confirmed with the shop owner.
 */
window.PRODUCTS = [
  // ---------------- Indian Sweets ----------------
  { id: 'gulab-jamun',    name: 'Gulab Jamun',    category: 'Indian Sweets',
    description: 'Soft, syrup-soaked milk dumplings — a timeless festive favourite.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-gulab-jamun.jpg',
    available: null, demo: true, visible: true },
  { id: 'kala-jamun',     name: 'Kala Jamun',     category: 'Indian Sweets',
    description: 'A deeper, caramelised cousin of the classic jamun, served in warm syrup.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-gulab-jamun.jpg',
    available: null, demo: true, visible: true },
  { id: 'rasgulla',       name: 'Rasgulla',       category: 'Indian Sweets',
    description: 'Feather-light chenna balls simmered in delicate sugar syrup.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-rasmalai.jpg',
    available: null, demo: true, visible: true },
  { id: 'rasmalai',       name: 'Rasmalai',       category: 'Indian Sweets',
    description: 'Silky chenna discs resting in chilled, saffron-kissed milk.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-rasmalai.jpg',
    available: null, demo: true, visible: true },
  { id: 'kaju-katli',     name: 'Kaju Katli',     category: 'Indian Sweets',
    description: 'Melt-in-the-mouth cashew diamonds finished with silver leaf.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-kaju-katli.jpg',
    available: null, demo: true, visible: true },
  { id: 'motichoor-laddu', name: 'Motichoor Laddu', category: 'Indian Sweets',
    description: 'Fine boondi pearls bound into classic round laddus.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-laddu.jpg',
    available: null, demo: true, visible: true },
  { id: 'besan-laddu',    name: 'Besan Laddu',    category: 'Indian Sweets',
    description: 'Roasted gram flour laddus with a rich, nutty aroma.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-laddu.jpg',
    available: null, demo: true, visible: true },
  { id: 'boondi-laddu',   name: 'Boondi Laddu',   category: 'Indian Sweets',
    description: 'Classic laddus of syrupy boondi — a celebration staple.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-laddu.jpg',
    available: null, demo: true, visible: true },
  { id: 'milk-cake',      name: 'Milk Cake',      category: 'Indian Sweets',
    description: 'Dense, caramelised milk squares with a signature grainy bite.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'kalakand',       name: 'Kalakand',       category: 'Indian Sweets',
    description: 'Moist, crumbly milk sweet with a delicately caramelised flavour.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'peda',           name: 'Peda',           category: 'Indian Sweets',
    description: 'Soft, fudgy milk pedas with a gentle hint of cardamom.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'malai-peda',     name: 'Malai Peda',     category: 'Indian Sweets',
    description: 'Extra-creamy pedas with a luscious, milky finish.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'soan-papdi',     name: 'Soan Papdi',     category: 'Indian Sweets',
    description: 'Flaky, cubed confection that dissolves into sweet strands.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'jalebi',         name: 'Jalebi',         category: 'Indian Sweets',
    description: 'Crisp, golden spirals soaked in saffron syrup — best enjoyed warm.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'imarti',         name: 'Imarti',         category: 'Indian Sweets',
    description: 'Chewy, deep-orange lentil-flour spirals in fragrant syrup.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'dhudi-halwa',    name: 'Dhudi Halwa',    category: 'Indian Sweets',
    description: 'Slow-cooked bottle-gourd halwa with cardamom and cashews.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'gajar-halwa',    name: 'Gajar Halwa',    category: 'Indian Sweets',
    description: 'Winter-favourite carrot halwa, rich and gently spiced.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'aflatoon',       name: 'Aflatoon',       category: 'Indian Sweets',
    description: 'A Mumbai-special semolina and khoya sweet with a dense, crumbly texture.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },

  // ---------------- Dry Fruit & Special Sweets ----------------
  { id: 'dry-fruit-barfi', name: 'Dry Fruit Barfi', category: 'Dry Fruit Sweets',
    description: 'Premium barfi studded with almonds, cashews and raisins.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-kaju-katli.jpg',
    available: null, demo: true, visible: true },
  { id: 'anjeer-barfi',   name: 'Anjeer Barfi',   category: 'Dry Fruit Sweets',
    description: 'Luxurious fig-and-nut barfi, naturally sweet and chewy.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-mithai-platter.jpg',
    available: null, demo: true, visible: true },
  { id: 'badam-katli',    name: 'Badam Katli',    category: 'Dry Fruit Sweets',
    description: 'Silky almond diamonds with a delicate silver finish.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-kaju-katli.jpg',
    available: null, demo: true, visible: true },

  // ---------------- Bakery ----------------
  { id: 'nankhatai',      name: 'Nankhatai',      category: 'Bakery',
    description: 'Buttery, crumbly Indian shortbread cookies with a pistachio touch.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-biscuits.jpg',
    available: null, demo: true, visible: true },
  { id: 'fruit-cake',     name: 'Fruit Cake',     category: 'Bakery',
    description: 'Classic loaf cake loaded with candied fruit — a celebration essential.',
    price: null, priceUnit: 'per kg', image: 'assets/images/demo-chocolate-cake.jpg',
    available: null, demo: true, visible: true },
  { id: 'dry-fruit-bread', name: 'Dry Fruit Bread', category: 'Bakery',
    description: 'Soft, rich bread generously studded with dry fruits.',
    price: null, priceUnit: 'per loaf', image: 'assets/images/demo-assorted-bread.jpg',
    available: null, demo: true, visible: true },
  { id: 'chocolate-pastry', name: 'Chocolate Pastry', category: 'Bakery',
    description: 'Layered chocolate pastry with a smooth ganache finish.',
    price: null, priceUnit: 'per piece', image: 'assets/images/demo-chocolate-cake.jpg',
    available: null, demo: true, visible: true }
];
