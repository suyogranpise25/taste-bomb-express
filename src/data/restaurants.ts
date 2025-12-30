export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  calories?: string;
  isVeg: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  emoji: string;
  category: string;
  items: MenuItem[];
}

export const restaurants: Restaurant[] = [
  {
    id: "momos-city",
    name: "Momos City",
    emoji: "🥟",
    category: "Momos",
    items: [
      { id: "mc1", name: "VEG Steamed Momos", price: 50, description: "Soft, delicate dumplings filled with fresh vegetables, steamed to perfection", calories: "120-150 kcal", isVeg: true },
      { id: "mc2", name: "VEG Fried Momos", price: 75, description: "Crispy golden-fried dumplings filled with savory veggies", calories: "180-220 kcal", isVeg: true },
      { id: "mc3", name: "VEG Cheesy Momos", price: 80, description: "Soft, veggie-filled dumplings loaded with melted cheese", calories: "220-260 kcal", isVeg: true },
      { id: "mc4", name: "VEG Kurkure Momos", price: 90, description: "Crunchy, crumb-coated veggie dumplings with spicy flavor", calories: "250-300 kcal", isVeg: true },
      { id: "mc5", name: "VEG Tandoori Momos", price: 90, description: "Smoky, marinated veggie dumplings with bold tandoori flavors", calories: "200-240 kcal", isVeg: true },
      { id: "mc6", name: "Steamed Chicken Momos", price: 100, description: "Tender chicken-filled dumplings steamed soft and juicy", calories: "160-200 kcal", isVeg: false },
      { id: "mc7", name: "Fried Chicken Momos", price: 110, description: "Crispy, golden-fried chicken momos packed with rich flavor", calories: "220-260 kcal", isVeg: false },
      { id: "mc8", name: "Kurkure Chicken Momos", price: 120, description: "Crunchy crumb-coated chicken dumplings with a spicy kick", calories: "260-320 kcal", isVeg: false },
      { id: "mc9", name: "Tandoori Chicken Momos", price: 130, description: "Smoky chicken momos in bold tandoori spices", calories: "210-260 kcal", isVeg: false },
    ]
  },
  {
    id: "hari-om-vada-pav",
    name: "Hari Om Vada Pav",
    emoji: "🍔",
    category: "Street Food",
    items: [
      { id: "hov1", name: "Vada Pav", price: 20, description: "Soft pav stuffed with a spicy potato vada", calories: "290-330 kcal", isVeg: true },
      { id: "hov2", name: "Samosa Pav", price: 15, description: "Crispy samosa packed inside pav for a hearty bite", calories: "320-360 kcal", isVeg: true },
      { id: "hov3", name: "Dhokla", price: 30, description: "Soft, fluffy steamed gram-flour cake (250g)", calories: "350-400 kcal", isVeg: true },
      { id: "hov4", name: "Kanda Bhaji", price: 30, description: "Crispy onion fritters with gram-flour coating (250g)", calories: "450-520 kcal", isVeg: true },
      { id: "hov5", name: "Jalebi & Fafda", price: 50, description: "Sweet, crispy jalebi paired with savory fafda (250g)", calories: "500-600 kcal", isVeg: true },
    ]
  },
  {
    id: "balaji-dosa",
    name: "Balaji Dosa Center",
    emoji: "🥞",
    category: "South Indian",
    items: [
      { id: "bd1", name: "Plain Dosa", price: 30, description: "Crispy, golden rice–lentil crepe served hot", calories: "160-200 kcal", isVeg: true },
      { id: "bd2", name: "Masala Dosa", price: 40, description: "Crispy dosa filled with spiced potato masala", calories: "300-350 kcal", isVeg: true },
      { id: "bd3", name: "Mysore Masala Dosa", price: 60, description: "Spicy, red-chutney-coated dosa filled with masala", calories: "350-420 kcal", isVeg: true },
      { id: "bd4", name: "Cheese Dosa", price: 40, description: "Classic dosa layered with melted cheese", calories: "280-330 kcal", isVeg: true },
      { id: "bd5", name: "Idli (3 pcs)", price: 30, description: "Soft, steamed rice cakes that are light and fluffy", calories: "120-150 kcal", isVeg: true },
      { id: "bd6", name: "Medu Vada (3 pcs)", price: 30, description: "Crispy-on-the-outside, soft-inside urad dal fritters", calories: "250-300 kcal", isVeg: true },
    ]
  },
  {
    id: "fusion-shawarma",
    name: "Fusion Shawarma",
    emoji: "🌯",
    category: "Shawarma",
    items: [
      { id: "fs1", name: "Regular Chicken Shawarma", price: 50, description: "Juicy shredded chicken wrapped with creamy sauces", calories: "280-330 kcal", isVeg: false },
      { id: "fs2", name: "Cheese Chicken Shawarma", price: 60, description: "Classic chicken shawarma enriched with melted cheese", calories: "330-390 kcal", isVeg: false },
      { id: "fs3", name: "Peri-Peri Chicken Shawarma", price: 60, description: "Spicy peri peri–marinated chicken wrapped in soft bread", calories: "300-360 kcal", isVeg: false },
      { id: "fs4", name: "Regular Veg Shawarma", price: 30, description: "Fresh veggies with light sauces wrapped soft", calories: "180-230 kcal", isVeg: true },
      { id: "fs5", name: "Paneer Shawarma", price: 50, description: "Soft paneer tossed in spices and rolled", calories: "260-320 kcal", isVeg: true },
      { id: "fs6", name: "Falafel Shawarma", price: 60, description: "Crispy falafel with tangy sauces in a wrap", calories: "280-340 kcal", isVeg: true },
    ]
  },
  {
    id: "sai-frankie",
    name: "Sai Frankie Corner",
    emoji: "🌮",
    category: "Rolls",
    items: [
      { id: "sf1", name: "Veg Frankie", price: 40, description: "Soft wrap filled with seasoned veggies", calories: "220-260 kcal", isVeg: true },
      { id: "sf2", name: "Veg & Cheese Frankie", price: 40, description: "Veg-loaded wrap topped with melted cheese", calories: "260-310 kcal", isVeg: true },
      { id: "sf3", name: "Paneer Schezwan Frankie", price: 70, description: "Schezwan-flavored paneer wrapped with bold spices", calories: "310-370 kcal", isVeg: true },
      { id: "sf4", name: "Chicken Frankie", price: 80, description: "Soft roll stuffed with juicy chicken filling", calories: "300-350 kcal", isVeg: false },
      { id: "sf5", name: "Chicken Tikka Frankie", price: 90, description: "Tandoori-marinated chicken tikka wrapped in a roll", calories: "330-390 kcal", isVeg: false },
    ]
  },
  {
    id: "dilshad-biryani",
    name: "Dilshad Khan Biryani",
    emoji: "🍚",
    category: "Biryani",
    items: [
      { id: "db1", name: "Veg Biryani", price: 70, description: "Aromatic rice cooked with mixed vegetables and spices", calories: "300-380 kcal", isVeg: true },
      { id: "db2", name: "Chicken Biryani", price: 80, description: "Fragrant rice layered with spiced chicken", calories: "350-430 kcal", isVeg: false },
      { id: "db3", name: "Hyderabadi Biryani", price: 100, description: "Rich dum-style biryani with bold spices", calories: "380-460 kcal", isVeg: false },
      { id: "db4", name: "Lucknow Biryani", price: 120, description: "Mild, aromatic biryani with delicate flavors", calories: "360-440 kcal", isVeg: false },
      { id: "db5", name: "Egg Biryani", price: 70, description: "Flavored rice cooked with boiled eggs and spices", calories: "320-380 kcal", isVeg: false },
    ]
  },
  {
    id: "crispy-burger",
    name: "Crispy Bite Burger",
    emoji: "🍔",
    category: "Burgers",
    items: [
      { id: "cb1", name: "Aloo Tikki Burger", price: 90, description: "Soft bun filled with crispy aloo tikki & sauces", calories: "280-340 kcal", isVeg: true },
      { id: "cb2", name: "Crispy Veg Burger", price: 140, description: "Crunchy veg patty with fresh veggies & cheese", calories: "320-400 kcal", isVeg: true },
      { id: "cb3", name: "Classic Chicken Burger", price: 140, description: "Juicy chicken patty with lettuce & mayo", calories: "300-380 kcal", isVeg: false },
      { id: "cb4", name: "Crispy Chicken Zinger", price: 250, description: "Thick crispy chicken fillet in a soft bun", calories: "380-480 kcal", isVeg: false },
      { id: "cb5", name: "Smoky BBQ Chicken Burger", price: 280, description: "Chicken patty coated in smoky BBQ sauce", calories: "360-450 kcal", isVeg: false },
    ]
  },
  {
    id: "the-fries",
    name: "The Fries",
    emoji: "🍟",
    category: "Fries",
    items: [
      { id: "tf1", name: "Straight Cut French Fries", price: 40, description: "Classic crispy fries", calories: "280-330 kcal", isVeg: true },
      { id: "tf2", name: "Peri-Peri French Fries", price: 60, description: "Fries tossed in spicy peri peri seasoning", calories: "310-370 kcal", isVeg: true },
      { id: "tf3", name: "Cheesy French Fries", price: 70, description: "Fries topped with melted cheese", calories: "350-420 kcal", isVeg: true },
      { id: "tf4", name: "Chilly Cheese Fries", price: 70, description: "Spicy fries loaded with cheese", calories: "360-430 kcal", isVeg: true },
      { id: "tf5", name: "Truffle French Fries", price: 80, description: "Premium fries infused with truffle flavor", calories: "330-400 kcal", isVeg: true },
    ]
  },
  {
    id: "kafeega-cafe",
    name: "Kafeega Cafe",
    emoji: "☕",
    category: "Coffee",
    items: [
      { id: "kc1", name: "Filter Coffee", price: 15, description: "Traditional South Indian coffee with milk", calories: "60-90 kcal", isVeg: true },
      { id: "kc2", name: "Cold Coffee", price: 40, description: "Chilled, creamy blended coffee", calories: "150-220 kcal", isVeg: true },
      { id: "kc3", name: "Cappuccino", price: 70, description: "Espresso with steamed milk and foam", calories: "80-120 kcal", isVeg: true },
      { id: "kc4", name: "Mocha Coffee", price: 70, description: "Chocolate-flavored coffee with milk", calories: "150-200 kcal", isVeg: true },
      { id: "kc5", name: "Flavored Latte", price: 90, description: "Sweet, creamy coffee with flavored syrups", calories: "180-250 kcal", isVeg: true },
    ]
  },
  {
    id: "milkshake-factory",
    name: "The Milkshake Factory",
    emoji: "🥤",
    category: "Beverages",
    items: [
      { id: "mf1", name: "Classic Vanilla Shake", price: 50, description: "Smooth, creamy vanilla milkshake", calories: "250-320 kcal", isVeg: true },
      { id: "mf2", name: "Rich Chocolate Shake", price: 55, description: "Thick chocolate shake with deep flavor", calories: "300-380 kcal", isVeg: true },
      { id: "mf3", name: "Oreo Cookie Shake", price: 60, description: "Creamy shake blended with Oreo bits", calories: "350-420 kcal", isVeg: true },
      { id: "mf4", name: "Kesar Pista Shake", price: 70, description: "Saffron–pistachio flavored rich shake", calories: "300-380 kcal", isVeg: true },
    ]
  },
];
