export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  calories?: string;
  isVeg: boolean;
  image?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  emoji: string;
  category: string;
  image?: string;
  rating?: number;
  deliveryTime?: string;
  items: MenuItem[];
}

// Category icons mapping
export const categoryIcons: Record<string, string> = {
  'Momos': '🥟',
  'Street Food': '🛒',
  'South Indian': '🥞',
  'Shawarma': '🌯',
  'Rolls': '🌮',
  'Biryani': '🍚',
  'Burgers': '🍔',
  'Fries': '🍟',
  'Coffee': '☕',
  'Beverages': '🥤',
  'Tea & Coffee': '🍵',
  'Snacks': '🍛',
  'Sandwiches': '🥪',
  'Chinese': '🥡',
  'North Indian': '🫓',
  'Desserts': '🍨',
  'Non-Veg': '🍖',
  'Egg': '🍳',
  'Chaat': '🫕',
  'Pasta': '🍝',
  'Pizza': '🍕',
  'Cakes': '🎂',
  'Ramen': '🍜',
  'Middle Eastern': '🥘',
  'Thali': '🍽️',
  'Seafood': '🐟',
  'Sweets': '🍬',
  'Healthy': '🍇',
};

// Restaurant images (using Unsplash for food images)
const restaurantImages: Record<string, string> = {
  'momos-city': 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop',
  'hari-om-vada-pav': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
  'balaji-dosa': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop',
  'fusion-shawarma': 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop',
  'sai-frankie': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop',
  'dilshad-biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
  'crispy-burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  'the-fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
  'kafeega-cafe': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop',
  'milkshake-factory': 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop',
  'mauly-tea': 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop',
  'pandharpuri-chai': 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop',
  'swami-snacks': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
  'sandwich-corner': 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
  'hare-krushna-dabeli': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
  'musale-chinese': 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop',
  'welcome-chinese': 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop',
  'paratha-walla': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
  'dinesh-chole': 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&h=300&fit=crop',
  'mocktail-juice': 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400&h=300&fit=crop',
  'ramj-pav-bhaji': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
  'maharaja-falooda': 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=300&fit=crop',
  'godva-icecream': 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=300&fit=crop',
  'makkhan-mutton': 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
  'kalyankar-anda': 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop',
  'jai-maa-durga': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
  'mini-pocket': 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop',
  'walk-a-pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
  'one-slice-pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
  'gunchiiis-cupcake': 'https://images.unsplash.com/photo-1519869325930-281384f9b5ef?w=400&h=300&fit=crop',
  'souffle-cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
  'spicy-town': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
  'ali-habibi': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
  'mahalaxmi-thali': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
  'malvan-tadka': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&h=300&fit=crop',
  'kalyan-farsan': 'https://images.unsplash.com/photo-1666190050267-23998fbd3a9e?w=400&h=300&fit=crop',
  'big-lotus': 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400&h=300&fit=crop',
};

// Helper function to get restaurant image
export const getRestaurantImage = (id: string): string => {
  return restaurantImages[id] || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop';
};

// Helper function to generate random rating and delivery time
const getRandomRating = () => (3.5 + Math.random() * 1.5).toFixed(1);
const getRandomDeliveryTime = () => `${15 + Math.floor(Math.random() * 20)}-${30 + Math.floor(Math.random() * 15)} min`;

export const restaurants: Restaurant[] = [
  {
    id: "momos-city",
    name: "Momos City",
    emoji: "🥟",
    category: "Momos",
    image: getRestaurantImage("momos-city"),
    rating: 4.5,
    deliveryTime: "15-25 min",
    items: [
      { id: "mc1", name: "VEG Steamed Momos", price: 50, description: "Soft, delicate dumplings filled with fresh vegetables, steamed to perfection", calories: "120-150 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=300&h=200&fit=crop" },
      { id: "mc2", name: "VEG Fried Momos", price: 75, description: "Crispy golden-fried dumplings filled with savory veggies", calories: "180-220 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?w=300&h=200&fit=crop" },
      { id: "mc3", name: "VEG Cheesy Momos", price: 80, description: "Soft, veggie-filled dumplings loaded with melted cheese", calories: "220-260 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&h=200&fit=crop" },
      { id: "mc4", name: "VEG Kurkure Momos", price: 90, description: "Crunchy, crumb-coated veggie dumplings with spicy flavor", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=300&h=200&fit=crop" },
      { id: "mc5", name: "VEG Tandoori Momos", price: 90, description: "Smoky, marinated veggie dumplings with bold tandoori flavors", calories: "200-240 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=300&h=200&fit=crop" },
      { id: "mc6", name: "Steamed Chicken Momos", price: 100, description: "Tender chicken-filled dumplings steamed soft and juicy", calories: "160-200 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&h=200&fit=crop" },
      { id: "mc7", name: "Fried Chicken Momos", price: 110, description: "Crispy, golden-fried chicken momos packed with rich flavor", calories: "220-260 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=300&h=200&fit=crop" },
      { id: "mc8", name: "Kurkure Chicken Momos", price: 120, description: "Crunchy crumb-coated chicken dumplings with a spicy kick", calories: "260-320 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&h=200&fit=crop" },
      { id: "mc9", name: "Tandoori Chicken Momos", price: 130, description: "Smoky chicken momos in bold tandoori spices", calories: "210-260 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "hari-om-vada-pav",
    name: "Hari Om Vada Pav",
    emoji: "🍔",
    category: "Street Food",
    items: [
      { id: "hov1", name: "Vada Pav", price: 20, description: "Soft pav stuffed with a spicy potato vada", calories: "290-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
      { id: "hov2", name: "Samosa Pav", price: 15, description: "Crispy samosa packed inside pav for a hearty bite", calories: "320-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "hov3", name: "Dhokla", price: 30, description: "Soft, fluffy steamed gram-flour cake (250g)", calories: "350-400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=200&fit=crop" },
      { id: "hov4", name: "Kanda Bhaji", price: 30, description: "Crispy onion fritters with gram-flour coating (250g)", calories: "450-520 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "hov5", name: "Jalebi & Fafda", price: 50, description: "Sweet, crispy jalebi paired with savory fafda (250g)", calories: "500-600 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1589135233689-8e2c9e2d74b2?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "balaji-dosa",
    name: "Balaji Dosa Center",
    emoji: "🥞",
    category: "South Indian",
    items: [
      { id: "bd1", name: "Plain Dosa", price: 30, description: "Crispy, golden rice–lentil crepe served hot", calories: "160-200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=300&h=200&fit=crop" },
      { id: "bd2", name: "Masala Dosa", price: 40, description: "Crispy dosa filled with spiced potato masala", calories: "300-350 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=300&h=200&fit=crop" },
      { id: "bd3", name: "Mysore Masala Dosa", price: 60, description: "Spicy, red-chutney-coated dosa filled with masala", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&h=200&fit=crop" },
      { id: "bd4", name: "Cheese Dosa", price: 40, description: "Classic dosa layered with melted cheese", calories: "280-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=300&h=200&fit=crop" },
      { id: "bd5", name: "Idli (3 pcs)", price: 30, description: "Soft, steamed rice cakes that are light and fluffy", calories: "120-150 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&h=200&fit=crop" },
      { id: "bd6", name: "Medu Vada (3 pcs)", price: 30, description: "Crispy-on-the-outside, soft-inside urad dal fritters", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "fusion-shawarma",
    name: "Fusion Shawarma",
    emoji: "🌯",
    category: "Shawarma",
    items: [
      { id: "fs1", name: "Regular Chicken Shawarma", price: 50, description: "Juicy shredded chicken wrapped with creamy sauces", calories: "280-330 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=300&h=200&fit=crop" },
      { id: "fs2", name: "Cheese Chicken Shawarma", price: 60, description: "Classic chicken shawarma enriched with melted cheese", calories: "330-390 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=300&h=200&fit=crop" },
      { id: "fs3", name: "Peri-Peri Chicken Shawarma", price: 60, description: "Spicy peri peri–marinated chicken wrapped in soft bread", calories: "300-360 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1633321702518-7fecdafb94d5?w=300&h=200&fit=crop" },
      { id: "fs4", name: "Regular Veg Shawarma", price: 30, description: "Fresh veggies with light sauces wrapped soft", calories: "180-230 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1540914124281-342587941389?w=300&h=200&fit=crop" },
      { id: "fs5", name: "Paneer Shawarma", price: 50, description: "Soft paneer tossed in spices and rolled", calories: "260-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop" },
      { id: "fs6", name: "Falafel Shawarma", price: 60, description: "Crispy falafel with tangy sauces in a wrap", calories: "280-340 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "sai-frankie",
    name: "Sai Frankie Corner",
    emoji: "🌮",
    category: "Rolls",
    items: [
      { id: "sf1", name: "Veg Frankie", price: 40, description: "Soft wrap filled with seasoned veggies", calories: "220-260 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=200&fit=crop" },
      { id: "sf2", name: "Veg & Cheese Frankie", price: 40, description: "Veg-loaded wrap topped with melted cheese", calories: "260-310 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop" },
      { id: "sf3", name: "Paneer Schezwan Frankie", price: 70, description: "Schezwan-flavored paneer wrapped with bold spices", calories: "310-370 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=300&h=200&fit=crop" },
      { id: "sf4", name: "Chicken Frankie", price: 80, description: "Soft roll stuffed with juicy chicken filling", calories: "300-350 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=300&h=200&fit=crop" },
      { id: "sf5", name: "Chicken Tikka Frankie", price: 90, description: "Tandoori-marinated chicken tikka wrapped in a roll", calories: "330-390 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "dilshad-biryani",
    name: "Dilshad Khan Biryani",
    emoji: "🍚",
    category: "Biryani",
    items: [
      { id: "db1", name: "Veg Biryani", price: 70, description: "Aromatic rice cooked with mixed vegetables and spices", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=200&fit=crop" },
      { id: "db2", name: "Chicken Biryani", price: 80, description: "Fragrant rice layered with spiced chicken", calories: "350-430 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=200&fit=crop" },
      { id: "db3", name: "Hyderabadi Biryani", price: 100, description: "Rich dum-style biryani with bold spices", calories: "380-460 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=300&h=200&fit=crop" },
      { id: "db4", name: "Lucknow Biryani", price: 120, description: "Mild, aromatic biryani with delicate flavors", calories: "360-440 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=300&h=200&fit=crop" },
      { id: "db5", name: "Egg Biryani", price: 70, description: "Flavored rice cooked with boiled eggs and spices", calories: "320-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "crispy-burger",
    name: "Crispy Bite Burger",
    emoji: "🍔",
    category: "Burgers",
    items: [
      { id: "cb1", name: "Aloo Tikki Burger", price: 90, description: "Soft bun filled with crispy aloo tikki & sauces", calories: "280-340 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop" },
      { id: "cb2", name: "Crispy Veg Burger", price: 140, description: "Crunchy veg patty with fresh veggies & cheese", calories: "320-400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=300&h=200&fit=crop" },
      { id: "cb3", name: "Classic Chicken Burger", price: 140, description: "Juicy chicken patty with lettuce & mayo", calories: "300-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop" },
      { id: "cb4", name: "Crispy Chicken Zinger", price: 250, description: "Thick crispy chicken fillet in a soft bun", calories: "380-480 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=300&h=200&fit=crop" },
      { id: "cb5", name: "Smoky BBQ Chicken Burger", price: 280, description: "Chicken patty coated in smoky BBQ sauce", calories: "360-450 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "the-fries",
    name: "The Fries",
    emoji: "🍟",
    category: "Fries",
    items: [
      { id: "tf1", name: "Straight Cut French Fries", price: 40, description: "Classic crispy fries", calories: "280-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=200&fit=crop" },
      { id: "tf2", name: "Peri-Peri French Fries", price: 60, description: "Fries tossed in spicy peri peri seasoning", calories: "310-370 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1630384060421-cb20aeb56c5e?w=300&h=200&fit=crop" },
      { id: "tf3", name: "Cheesy French Fries", price: 70, description: "Fries topped with melted cheese", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=300&h=200&fit=crop" },
      { id: "tf4", name: "Chilly Cheese Fries", price: 70, description: "Spicy fries loaded with cheese", calories: "360-430 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1608039829572-a5a9a9e32e52?w=300&h=200&fit=crop" },
      { id: "tf5", name: "Truffle French Fries", price: 80, description: "Premium fries infused with truffle flavor", calories: "330-400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "kafeega-cafe",
    name: "Kafeega Cafe",
    emoji: "☕",
    category: "Coffee",
    items: [
      { id: "kc1", name: "Filter Coffee", price: 15, description: "Traditional South Indian coffee with milk", calories: "60-90 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&h=200&fit=crop" },
      { id: "kc2", name: "Cold Coffee", price: 40, description: "Chilled, creamy blended coffee", calories: "150-220 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop" },
      { id: "kc3", name: "Cappuccino", price: 70, description: "Espresso with steamed milk and foam", calories: "80-120 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300&h=200&fit=crop" },
      { id: "kc4", name: "Mocha Coffee", price: 70, description: "Chocolate-flavored coffee with milk", calories: "150-200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=300&h=200&fit=crop" },
      { id: "kc5", name: "Flavored Latte", price: 90, description: "Sweet, creamy coffee with flavored syrups", calories: "180-250 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "milkshake-factory",
    name: "The Milkshake Factory",
    emoji: "🥤",
    category: "Beverages",
    items: [
      { id: "mf1", name: "Classic Vanilla Shake", price: 50, description: "Smooth, creamy vanilla milkshake", calories: "250-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop" },
      { id: "mf2", name: "Rich Chocolate Shake", price: 55, description: "Thick chocolate shake with deep flavor", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop" },
      { id: "mf3", name: "Oreo Cookie Shake", price: 60, description: "Creamy shake blended with Oreo bits", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1568901839119-631418a3910d?w=300&h=200&fit=crop" },
      { id: "mf4", name: "Kesar Pista Shake", price: 70, description: "Saffron–pistachio flavored rich shake", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "mauly-tea",
    name: "Mauly Tea Corner",
    emoji: "🍵",
    category: "Tea & Coffee",
    items: [
      { id: "mt1", name: "Black Tea (Small)", price: 10, description: "Light, unsweetened tea", calories: "2-5 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop" },
      { id: "mt2", name: "Black Tea (Medium)", price: 20, description: "Light, unsweetened tea", calories: "2-5 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=300&h=200&fit=crop" },
      { id: "mt3", name: "Milk Tea (Small)", price: 10, description: "Creamy tea with milk and sugar", calories: "60-100 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop" },
      { id: "mt4", name: "Milk Tea (Medium)", price: 20, description: "Creamy tea with milk and sugar", calories: "60-100 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=300&h=200&fit=crop" },
      { id: "mt5", name: "Black Coffee (Small)", price: 10, description: "Strong, unsweetened coffee", calories: "2-5 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&h=200&fit=crop" },
      { id: "mt6", name: "Black Coffee (Medium)", price: 20, description: "Strong, unsweetened coffee", calories: "2-5 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1495774856032-8b90bbb32b32?w=300&h=200&fit=crop" },
      { id: "mt7", name: "Milk Coffee (Small)", price: 10, description: "Smooth coffee with milk and sugar", calories: "70-110 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop" },
      { id: "mt8", name: "Milk Coffee (Medium)", price: 20, description: "Smooth coffee with milk and sugar", calories: "70-110 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=200&fit=crop" },
      { id: "mt9", name: "Cream Roll", price: 5, description: "Soft pastry filled with sweet cream", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "pandharpuri-chai",
    name: "Pandharpuri Chai",
    emoji: "☕",
    category: "Tea & Coffee",
    items: [
      { id: "pc1", name: "Black Tea", price: 7, description: "Light, unsweetened tea", calories: "2-5 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop" },
      { id: "pc2", name: "Milk Tea", price: 10, description: "Creamy tea with milk and sugar", calories: "60-100 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop" },
      { id: "pc3", name: "Cream Roll", price: 7, description: "Sweet, soft pastry filled with cream", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "swami-snacks",
    name: "Swami Snacks Corner",
    emoji: "🍛",
    category: "Snacks",
    items: [
      { id: "ss1", name: "Sheera", price: 20, description: "Sweet, ghee-rich semolina dessert", calories: "220-280 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1589135233689-8e2c9e2d74b2?w=300&h=200&fit=crop" },
      { id: "ss2", name: "Upma/Uppitu", price: 20, description: "Savory semolina dish with veggies and spices", calories: "180-230 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=200&fit=crop" },
      { id: "ss3", name: "Poha", price: 20, description: "Light flattened rice cooked with onions and spices", calories: "150-200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=300&h=200&fit=crop" },
      { id: "ss4", name: "Misal Pav", price: 30, description: "Spicy sprout curry served with pav", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
      { id: "ss5", name: "Sabudana Khichdi", price: 30, description: "Tapioca pearls cooked with peanuts and ghee", calories: "280-340 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "ss6", name: "Black Tea", price: 7, description: "Light, unsweetened tea", calories: "2-5 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop" },
      { id: "ss7", name: "Milk Tea", price: 10, description: "Creamy tea with milk and sugar", calories: "60-100 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop" },
      { id: "ss8", name: "Cream Roll", price: 7, description: "Sweet, soft pastry filled with cream", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=300&h=200&fit=crop" },
      { id: "ss9", name: "Sabudana Vada", price: 30, description: "Crispy deep-fried sabudana patties", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "sandwich-corner",
    name: "Sandwich Corner",
    emoji: "🥪",
    category: "Sandwiches",
    items: [
      { id: "sc1", name: "Veg Sandwich", price: 30, description: "Fresh veggie-filled sandwich with light seasoning", calories: "180-220 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=200&fit=crop" },
      { id: "sc2", name: "Cheese Sandwich", price: 40, description: "Soft bread layered with melted cheese", calories: "240-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=200&fit=crop" },
      { id: "sc3", name: "Veg Cheese Grilled", price: 50, description: "Grilled veggie sandwich topped with cheese", calories: "260-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=300&h=200&fit=crop" },
      { id: "sc4", name: "Chilly Cheese Sandwich", price: 60, description: "Spicy green chilly and cheese combo", calories: "280-350 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1481070555726-e2fe8357571d?w=300&h=200&fit=crop" },
      { id: "sc5", name: "Paneer Tikka Sandwich", price: 70, description: "Tandoori-spiced paneer stuffed between toasted bread", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300&h=200&fit=crop" },
      { id: "sc6", name: "Spinach Corn & Cheese", price: 70, description: "Creamy cheese mixed with spinach and sweet corn", calories: "290-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=300&h=200&fit=crop" },
      { id: "sc7", name: "Bombay Sandwich", price: 50, description: "Layered veggies with chutney in classic Mumbai style", calories: "250-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300&h=200&fit=crop" },
      { id: "sc8", name: "Chicken Mayonnaise Sandwich", price: 60, description: "Juicy chicken mixed with mayo in soft bread", calories: "280-340 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=300&h=200&fit=crop" },
      { id: "sc9", name: "Chicken Tikka Sandwich", price: 70, description: "Flavorful chicken tikka stuffed in a toasted sandwich", calories: "300-370 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1554433607-66b5efe9d304?w=300&h=200&fit=crop" },
      { id: "sc10", name: "Egg & Cheese Sandwich", price: 30, description: "Soft bread filled with egg and melted cheese", calories: "220-280 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "hare-krushna-dabeli",
    name: "Hare Krushna Dabeli",
    emoji: "🍔",
    category: "Street Food",
    items: [
      { id: "hkd1", name: "Normal Dabeli", price: 20, description: "Spicy mashed potato filling in pav with chutneys and peanuts", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
      { id: "hkd2", name: "Butter Dabeli", price: 30, description: "Rich, buttery dabeli with extra flavor and softness", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "musale-chinese",
    name: "Musale Chinese Bhel",
    emoji: "🍜",
    category: "Chinese",
    items: [
      { id: "mcb1", name: "Chinese Bhel", price: 15, description: "Crispy noodles tossed with veggies and sauces", calories: "180-230 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&h=200&fit=crop" },
      { id: "mcb2", name: "Manchurian Chinese Bhel", price: 20, description: "Chinese bhel mixed with manchurian chunks", calories: "220-280 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
      { id: "mcb3", name: "Gobi Manchurian", price: 20, description: "Crispy cauliflower tossed in spicy Indo-Chinese sauce", calories: "200-260 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?w=300&h=200&fit=crop" },
      { id: "mcb4", name: "Veg Manchurian Noodles", price: 30, description: "Noodles mixed with veg manchurian balls", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop" },
      { id: "mcb5", name: "Veg Manchurian Schezwan Noodles", price: 30, description: "Spicy schezwan noodles blended with manchurian", calories: "320-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
      { id: "mcb6", name: "Veg Manchurian Fried Rice", price: 30, description: "Fried rice tossed with manchurian pieces", calories: "280-340 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop" },
      { id: "mcb7", name: "Veg Manchurian Schezwan Fried Rice", price: 30, description: "Spicy schezwan fried rice with manchurian", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=200&fit=crop" },
      { id: "mcb8", name: "Veg Manchurian (Gravy)", price: 40, description: "Soft manchurian balls in thick gravy", calories: "200-260 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?w=300&h=200&fit=crop" },
      { id: "mcb9", name: "Veg Hot Manchurian Soup", price: 30, description: "Spicy, tangy soup with manchurian bits", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "welcome-chinese",
    name: "Welcome Chinese Corner",
    emoji: "🥡",
    category: "Chinese",
    items: [
      { id: "wc1", name: "Veg Manchurian (Dry/Gravy)", price: 80, description: "Classic dry or gravy manchurian", calories: "220-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?w=300&h=200&fit=crop" },
      { id: "wc2", name: "Chilly Paneer (Dry)", price: 80, description: "Stir-fried paneer in spicy chilli sauce", calories: "250-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop" },
      { id: "wc3", name: "Crispy Chilly Potato", price: 80, description: "Fried potato strips coated in chilli sauce", calories: "260-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1630384060421-cb20aeb56c5e?w=300&h=200&fit=crop" },
      { id: "wc4", name: "Veg Spring Roll", price: 80, description: "Crispy rolls stuffed with veggies", calories: "180-240 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1548507410-bb4a66f8c3c8?w=300&h=200&fit=crop" },
      { id: "wc5", name: "Veg Hakka Noodles", price: 90, description: "Stir-fried noodles with veggies", calories: "280-340 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop" },
      { id: "wc6", name: "Veg Schezwan Noodles", price: 80, description: "Spicy schezwan-flavored noodles", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
      { id: "wc7", name: "Chilly Garlic Noodles", price: 90, description: "Noodles tossed with chilli and garlic", calories: "290-350 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=300&h=200&fit=crop" },
      { id: "wc8", name: "Veg Fried Rice", price: 90, description: "Light, flavorful rice tossed with vegetables", calories: "250-310 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop" },
      { id: "wc9", name: "Veg Schezwan Fried Rice", price: 90, description: "Spicy fried rice blended with schezwan sauce", calories: "270-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=200&fit=crop" },
      { id: "wc10", name: "Triple Schezwan Rice", price: 90, description: "Rice, noodles, and gravy combo in schezwan style", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=300&h=200&fit=crop" },
      { id: "wc11", name: "Veg Manchow Soup", price: 70, description: "Spicy, crunchy noodle-topped soup", calories: "100-140 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop" },
      { id: "wc12", name: "Veg Sweet Corn Soup", price: 60, description: "Creamy sweet corn soup with veggies", calories: "90-130 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=300&h=200&fit=crop" },
      { id: "wc13", name: "Gobi Manchurian", price: 60, description: "Fried cauliflower tossed in Indo-Chinese sauces", calories: "200-260 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?w=300&h=200&fit=crop" },
      { id: "wc14", name: "Egg Fried Rice", price: 70, description: "Flavorful fried rice mixed with scrambled eggs", calories: "280-330 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop" },
      { id: "wc15", name: "Chicken Lollipop", price: 100, description: "Crispy, spicy fried chicken drumettes", calories: "250-320 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=300&h=200&fit=crop" },
      { id: "wc16", name: "Chicken Chilly (Dry/Gravy)", price: 90, description: "Chicken tossed in spicy chilli sauce", calories: "260-340 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&h=200&fit=crop" },
      { id: "wc17", name: "Chicken Crispy", price: 90, description: "Crunchy fried chicken coated in bold sauces", calories: "280-360 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop" },
      { id: "wc18", name: "Chicken Manchurian (Dry/Gravy)", price: 80, description: "Spicy Indo-Chinese chicken manchurian", calories: "280-350 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&h=200&fit=crop" },
      { id: "wc19", name: "Spicy Crispy Chicken", price: 90, description: "Extra-crispy chicken with hot seasonings", calories: "300-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=300&h=200&fit=crop" },
      { id: "wc20", name: "Chicken 65", price: 90, description: "Fiery South-Indian style fried chicken", calories: "260-330 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=300&h=200&fit=crop" },
      { id: "wc21", name: "Prawns Chilly", price: 200, description: "Stir-fried prawns in spicy chilli sauce", calories: "220-280 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300&h=200&fit=crop" },
      { id: "wc22", name: "Chicken Fried Rice", price: 70, description: "Chicken tossed with fried rice and veggies", calories: "300-360 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop" },
      { id: "wc23", name: "Chicken Schezwan Rice", price: 80, description: "Spicy schezwan rice mixed with chicken", calories: "320-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=200&fit=crop" },
      { id: "wc24", name: "Chicken Triple Schezwan Rice", price: 130, description: "Chicken rice, noodles & gravy combo", calories: "380-450 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=300&h=200&fit=crop" },
      { id: "wc25", name: "Chicken Schezwan Noodles", price: 80, description: "Spicy schezwan noodles cooked with chicken", calories: "320-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "paratha-walla",
    name: "Paratha Walla",
    emoji: "🫓",
    category: "North Indian",
    items: [
      { id: "pw1", name: "Aloo Paratha", price: 30, description: "Soft wheat paratha stuffed with spiced potato filling", calories: "280-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop" },
      { id: "pw2", name: "Pyaz Paratha", price: 35, description: "Flavorful paratha filled with seasoned onions", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop" },
      { id: "pw3", name: "Mooli Paratha", price: 35, description: "Light, spiced radish-stuffed paratha", calories: "240-290 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "pw4", name: "Gobi Paratha", price: 40, description: "Cauliflower-stuffed paratha with mild spices", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "pw5", name: "Mix Veg Paratha", price: 40, description: "Paratha filled with a mix of seasoned vegetables", calories: "260-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=200&fit=crop" },
      { id: "pw6", name: "Matara Paratha", price: 40, description: "Green-pea–stuffed paratha with spices", calories: "260-310 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop" },
      { id: "pw7", name: "Paneer Paratha", price: 50, description: "Soft paratha filled with crumbled, spiced paneer", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop" },
      { id: "pw8", name: "Cheese Paratha", price: 60, description: "Rich paratha stuffed with gooey melted cheese", calories: "320-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop" },
      { id: "pw9", name: "Keema Paratha", price: 80, description: "Spiced minced-meat–filled paratha", calories: "350-420 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300&h=200&fit=crop" },
      { id: "pw10", name: "Mughlai Paratha", price: 70, description: "Royal-style stuffed paratha with egg and spices", calories: "380-450 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "dinesh-chole",
    name: "Dinesh Chole Bhature Wala",
    emoji: "🍲",
    category: "North Indian",
    items: [
      { id: "dc1", name: "Chole Bhature", price: 40, description: "Fluffy bhature served with spicy chole", calories: "400-520 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "dc2", name: "Puri Bhaji", price: 30, description: "Crispy puris with mildly spiced potato sabzi", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=200&fit=crop" },
      { id: "dc3", name: "Chola Kulcha", price: 40, description: "Soft kulcha paired with tangy chole", calories: "320-400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop" },
      { id: "dc4", name: "Amritsari Chole Kulche", price: 50, description: "Rich, flavorful chole with buttery kulchas", calories: "360-440 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop" },
      { id: "dc5", name: "Aloo Kulcha", price: 30, description: "Stuffed kulcha filled with seasoned potatoes", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "dc6", name: "Onion Kulcha", price: 30, description: "Kulcha stuffed with spiced onions", calories: "240-290 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "dc7", name: "Paneer Kulcha", price: 70, description: "Soft kulcha filled with spiced paneer", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop" },
      { id: "dc8", name: "Garlic Kulcha", price: 70, description: "Aroma-rich garlic-infused kulcha", calories: "260-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop" },
      { id: "dc9", name: "Chilly Cheese Kulcha", price: 70, description: "Kulcha stuffed with spicy chilli and melted cheese", calories: "330-390 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop" },
      { id: "dc10", name: "Plain Kulcha", price: 20, description: "Soft, fluffy tandoor-baked kulcha", calories: "180-220 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "dc11", name: "Butter Kulcha", price: 30, description: "Soft kulcha brushed with butter", calories: "220-260 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "dc12", name: "Naan", price: 30, description: "Classic tandoori flatbread", calories: "220-260 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop" },
      { id: "dc13", name: "Butter Naan", price: 40, description: "Soft naan topped with butter", calories: "260-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "mocktail-juice",
    name: "Mocktail Juice Town",
    emoji: "🍹",
    category: "Beverages",
    items: [
      { id: "mj1", name: "Mixed Fruit Juice", price: 20, description: "Blend of assorted fresh fruits", calories: "90-130 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=300&h=200&fit=crop" },
      { id: "mj2", name: "Litchi Juice", price: 30, description: "Sweet, refreshing litchi drink", calories: "100-140 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=200&fit=crop" },
      { id: "mj3", name: "Orange Juice", price: 40, description: "Fresh citrus juice rich in vitamin C", calories: "80-120 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=200&fit=crop" },
      { id: "mj4", name: "Pomegranate Juice", price: 50, description: "Antioxidant-rich sweet–tangy juice", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?w=300&h=200&fit=crop" },
      { id: "mj5", name: "Mango Juice", price: 40, description: "Thick, sweet mango drink", calories: "120-170 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=300&h=200&fit=crop" },
      { id: "mj6", name: "Aam Panna", price: 30, description: "Tangy raw-mango cooler", calories: "70-100 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=300&h=200&fit=crop" },
      { id: "mj7", name: "Jaljeera", price: 10, description: "Spiced mint–cumin drink", calories: "25-40 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=200&fit=crop" },
      { id: "mj8", name: "Mosambi Juice", price: 30, description: "Mild, refreshing sweet-lime juice", calories: "70-110 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=200&fit=crop" },
      { id: "mj9", name: "Watermelon Juice", price: 30, description: "Hydrating and sweet watermelon blend", calories: "40-70 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=300&h=200&fit=crop" },
      { id: "mj10", name: "Sugarcane Juice", price: 20, description: "Naturally sweet cane juice", calories: "110-150 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?w=300&h=200&fit=crop" },
      { id: "mj11", name: "Apple Juice", price: 70, description: "Smooth, mildly sweet apple extract", calories: "110-150 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=300&h=200&fit=crop" },
      { id: "mj12", name: "Virgin Mojito", price: 50, description: "Mint-lime soda mocktail", calories: "70-110 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=300&h=200&fit=crop" },
      { id: "mj13", name: "Virgin Piña Colada", price: 40, description: "Coconut–pineapple creamy mocktail", calories: "130-180 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&h=200&fit=crop" },
      { id: "mj14", name: "No-Tequila Sunrise", price: 60, description: "Orange–grenadine layered mocktail", calories: "120-170 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop" },
      { id: "mj15", name: "Blended Fruit Punch", price: 40, description: "Sweet mixed-fruit beverage", calories: "100-150 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "ramj-pav-bhaji",
    name: "Ramj Pav Bhaji Wala",
    emoji: "🍛",
    category: "Street Food",
    items: [
      { id: "rpb1", name: "Classic Pav Bhaji", price: 80, description: "Spicy mashed vegetable bhaji served with pav", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
      { id: "rpb2", name: "Butter Pav Bhaji", price: 100, description: "Rich pav bhaji topped with extra butter", calories: "420-520 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "rpb3", name: "Cheese Pav Bhaji", price: 100, description: "Bhaji loaded with melted cheese", calories: "450-550 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=200&fit=crop" },
      { id: "rpb4", name: "Paneer Pav Bhaji", price: 110, description: "Paneer-added bhaji served with pav", calories: "380-460 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop" },
      { id: "rpb5", name: "Jain Pav Bhaji", price: 90, description: "No-onion, no-garlic bhaji with pav", calories: "330-400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
      { id: "rpb6", name: "Cheese Masala Pav", price: 30, description: "Toasted pav stuffed with masala and cheese", calories: "250-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "rpb7", name: "Only Bhaji", price: 70, description: "Flavorful pav bhaji gravy without pav", calories: "220-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=200&fit=crop" },
      { id: "rpb8", name: "Tawa Pulao", price: 80, description: "Mumbai-style spicy pulao cooked on tawa", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=200&fit=crop" },
      { id: "rpb9", name: "Cheese Tawa Pulao", price: 100, description: "Tawa pulao topped with melted cheese", calories: "340-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&h=200&fit=crop" },
      { id: "rpb10", name: "Extra Butter Pav", price: 10, description: "Soft pav coated with butter", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "maharaja-falooda",
    name: "Maharaja Falooda",
    emoji: "🍨",
    category: "Desserts",
    items: [
      { id: "maf1", name: "Rose Rabdi Falooda", price: 60, description: "Rose-flavored falooda topped with rich rabdi", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=300&h=200&fit=crop" },
      { id: "maf2", name: "Mix Rabdi Falooda", price: 60, description: "Mixed-flavor falooda layered with creamy rabdi", calories: "360-430 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
      { id: "maf3", name: "Rajbhog Rabdi Falooda", price: 70, description: "Rajbhog-flavored falooda enriched with rabdi", calories: "380-450 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=300&h=200&fit=crop" },
      { id: "maf4", name: "Chocolate Rabdi Falooda", price: 70, description: "Chocolate falooda blended with thick rabdi", calories: "400-480 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop" },
      { id: "maf5", name: "Pista Rabdi Falooda", price: 60, description: "Pistachio-rich falooda topped with creamy rabdi", calories: "360-430 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
      { id: "maf6", name: "Fusion Special Rabdi Falooda", price: 90, description: "Multi-layered premium falooda with rabdi", calories: "420-520 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=300&h=200&fit=crop" },
      { id: "maf7", name: "Butterscotch Falooda", price: 50, description: "Butterscotch-flavored falooda with crunchy bits", calories: "360-430 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop" },
      { id: "maf8", name: "Anjeer Honey Falooda", price: 50, description: "Fig and honey-infused falooda", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
      { id: "maf9", name: "Gadbad Falooda", price: 70, description: "Mixed ice cream falooda with multiple layers", calories: "380-460 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=300&h=200&fit=crop" },
      { id: "maf10", name: "Malai Falooda", price: 80, description: "Rich malai-flavored falooda", calories: "390-470 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
      { id: "maf11", name: "Mango Falooda", price: 70, description: "Sweet mango-flavored falooda", calories: "360-430 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=300&h=200&fit=crop" },
      { id: "maf12", name: "Dry Fruits Falooda", price: 80, description: "Loaded falooda topped with assorted dry fruits", calories: "400-480 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=300&h=200&fit=crop" },
      { id: "maf13", name: "Chocolate Choco Chips Falooda", price: 90, description: "Chocolate falooda layered with choco chips", calories: "420-510 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "godva-icecream",
    name: "Godva Ice Cream & Kulfi",
    emoji: "🍦",
    category: "Desserts",
    items: [
      { id: "gi1", name: "Malai Rabdi Kulfi", price: 40, description: "Thick malai kulfi dipped in rabdi", calories: "220-280 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=300&h=200&fit=crop" },
      { id: "gi2", name: "Gulkand Rabdi Kulfi", price: 40, description: "Rose-gulkand kulfi topped with rabdi", calories: "230-290 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
      { id: "gi3", name: "Paan Rabdi Kulfi", price: 40, description: "Paan-flavored kulfi infused with rabdi", calories: "220-280 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=300&h=200&fit=crop" },
      { id: "gi4", name: "Rajbhog Rabdi Kulfi", price: 40, description: "Rajbhog-flavored kulfi served with rabdi", calories: "230-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=300&h=200&fit=crop" },
      { id: "gi5", name: "Kesar Pista Kulfi (1 Stick)", price: 30, description: "Creamy saffron–pistachio kulfi", calories: "180-220 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300&h=200&fit=crop" },
      { id: "gi6", name: "Vanilla Scoop", price: 40, description: "Classic creamy vanilla ice cream", calories: "130-180 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop" },
      { id: "gi7", name: "Chocolate Scoop", price: 40, description: "Rich dark chocolate ice cream", calories: "150-200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop" },
      { id: "gi8", name: "Strawberry Scoop", price: 40, description: "Sweet strawberry-flavored scoop", calories: "130-180 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=300&h=200&fit=crop" },
      { id: "gi9", name: "Mango Scoop", price: 50, description: "Fresh mango ice cream scoop", calories: "140-190 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=300&h=200&fit=crop" },
      { id: "gi10", name: "Butterscotch Scoop", price: 50, description: "Caramelized butterscotch crunch scoop", calories: "160-210 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "makkhan-mutton",
    name: "Makkhan Mutton Corner",
    emoji: "🍖",
    category: "Non-Veg",
    items: [
      { id: "mm1", name: "Mutton Curry (Single)", price: 100, description: "Tender mutton pieces cooked in spiced gravy", calories: "350-450 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300&h=200&fit=crop" },
      { id: "mm2", name: "Mutton Curry (Double)", price: 180, description: "Double portion of spicy mutton curry", calories: "700-900 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=300&h=200&fit=crop" },
      { id: "mm3", name: "Mutton Bhuna", price: 180, description: "Dry, roasted mutton with bold spices", calories: "400-520 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=300&h=200&fit=crop" },
      { id: "mm4", name: "Mutton Rogan Josh", price: 180, description: "Kashmiri-style mutton in aromatic red gravy", calories: "380-480 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=300&h=200&fit=crop" },
      { id: "mm5", name: "Mutton Keema", price: 100, description: "Minced mutton cooked with spices", calories: "300-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300&h=200&fit=crop" },
      { id: "mm6", name: "Keema Pav", price: 80, description: "Spiced minced meat served with pav", calories: "320-400 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
      { id: "mm7", name: "Mutton Leg Piece", price: 150, description: "Succulent mutton leg cooked tender", calories: "400-500 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=300&h=200&fit=crop" },
      { id: "mm8", name: "Mutton Rice (Single)", price: 80, description: "Flavored rice served with mutton curry", calories: "350-430 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=200&fit=crop" },
      { id: "mm9", name: "Mutton Biryani (Small)", price: 150, description: "Aromatic biryani layered with mutton pieces", calories: "450-550 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "kalyankar-anda",
    name: "Kalyankar Anda Pav Center",
    emoji: "🍳",
    category: "Egg",
    items: [
      { id: "ka1", name: "Single Anda Bhurji", price: 20, description: "One-egg scrambled bhurji", calories: "90-130 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=200&fit=crop" },
      { id: "ka2", name: "Anda Bhurji Pav (2 Eggs)", price: 30, description: "Spicy scrambled eggs with pav", calories: "250-320 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1604135307399-86c6ce0aba8e?w=300&h=200&fit=crop" },
      { id: "ka3", name: "Butter Bhurji Pav (2 Eggs)", price: 40, description: "Rich, buttery egg bhurji with pav", calories: "300-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=200&fit=crop" },
      { id: "ka4", name: "Bhurji with Roti", price: 25, description: "Egg bhurji served with roti", calories: "220-280 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1604135307399-86c6ce0aba8e?w=300&h=200&fit=crop" },
      { id: "ka5", name: "Boiled Anda Bhurji", price: 40, description: "Light scrambled eggs made from boiled eggs", calories: "160-210 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=200&fit=crop" },
      { id: "ka6", name: "Cheese Bhurji Pav", price: 50, description: "Egg bhurji mixed with cheese and served with pav", calories: "320-400 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1604135307399-86c6ce0aba8e?w=300&h=200&fit=crop" },
      { id: "ka7", name: "Kachi Pakki Bhurji", price: 20, description: "Mildly spiced egg bhurji dish", calories: "160-200 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=200&fit=crop" },
      { id: "ka8", name: "Anda Bhurji Rice Bowl", price: 40, description: "Spicy egg bhurji served over rice", calories: "300-360 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop" },
      { id: "ka9", name: "Bun Anda Bhurji", price: 50, description: "Egg bhurji stuffed in a soft bun", calories: "260-330 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1604135307399-86c6ce0aba8e?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "jai-maa-durga",
    name: "Jai Maa Durga Panipuri",
    emoji: "🫕",
    category: "Chaat",
    items: [
      { id: "jmd1", name: "Pani Puri", price: 30, description: "Crunchy puris filled with spicy tangy water", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "jmd2", name: "Trio-Flavor Pani Puri", price: 30, description: "Three-flavor pani puri with sweet, spicy & tangy waters", calories: "130-170 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "jmd3", name: "Lahsuni Pani Puri", price: 30, description: "Garlic-infused spicy pani for bold taste", calories: "130-170 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "jmd4", name: "Jeera Delight Pani Puri", price: 30, description: "Refreshing cumin-flavored pani puri", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "jmd5", name: "Dahi Puri", price: 40, description: "Puris topped with curd, chutneys & sev", calories: "180-240 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "jmd6", name: "Ragda Puri", price: 30, description: "Crispy puris loaded with hot ragda & spices", calories: "160-210 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "jmd7", name: "Sev Puri Chaat", price: 30, description: "Tangy puris with potatoes, chutneys & sev", calories: "150-200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "jmd8", name: "Ragda Pattice", price: 30, description: "Potato patties topped with ragda & chutneys", calories: "180-230 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop" },
      { id: "jmd9", name: "Classic Bhel Puri", price: 30, description: "Puffed rice mixed with chutneys & sev", calories: "150-200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
      { id: "jmd10", name: "Spicy Masala Bhel", price: 15, description: "Extra-spicy bhel with chutneys", calories: "140-180 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop" },
      { id: "jmd11", name: "Dry Bhel (Sookha Bhel)", price: 30, description: "Dry, crunchy bhel without chutneys", calories: "120-160 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "mini-pocket",
    name: "Mini Pocket Snacks",
    emoji: "🍝",
    category: "Snacks",
    items: [
      { id: "mp1", name: "Plain Maggi", price: 25, description: "Simple masala Maggi noodles", calories: "280-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop" },
      { id: "mp2", name: "Street Masala Maggi", price: 30, description: "Spicy street-style Maggi", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
      { id: "mp3", name: "Butter Maggi", price: 35, description: "Masala Maggi enriched with butter", calories: "330-390 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop" },
      { id: "mp4", name: "Cheese Maggi", price: 40, description: "Cheesy, creamy Maggi noodles", calories: "350-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
      { id: "mp5", name: "Corn & Cheese Maggi", price: 50, description: "Maggi cooked with sweet corn and cheese", calories: "360-440 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop" },
      { id: "mp6", name: "Double Masala Maggi", price: 50, description: "Extra spice-loaded Maggi", calories: "320-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
      { id: "mp7", name: "Schezwan Maggi", price: 45, description: "Spicy Indo-Chinese schezwan Maggi", calories: "330-400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop" },
      { id: "mp8", name: "Anda Bhurji Maggi", price: 50, description: "Scrambled egg mixed into Maggi", calories: "350-420 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8e6?w=300&h=200&fit=crop" },
      { id: "mp9", name: "Keema Maggi", price: 60, description: "Rich keema tossed with Maggi noodles", calories: "380-460 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop" },
      { id: "mp10", name: "Masala Macaroni", price: 50, description: "Spicy Indian-style macaroni tossed with veggies", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "walk-a-pasta",
    name: "Walk A Pasta",
    emoji: "🍝",
    category: "Pasta",
    items: [
      { id: "wap1", name: "Schezwan Pasta", price: 55, description: "Bold, spicy Indo-Chinese pasta", calories: "320-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop" },
      { id: "wap2", name: "White Sauce Veggie Pasta", price: 70, description: "Creamy pasta cooked in rich white sauce", calories: "380-450 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=300&h=200&fit=crop" },
      { id: "wap3", name: "Red Sauce Tangy Pasta", price: 40, description: "Tomato-based tangy pasta", calories: "300-360 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=300&h=200&fit=crop" },
      { id: "wap4", name: "Chicken Chunks Pasta", price: 50, description: "Pasta mixed with tender chicken pieces", calories: "330-400 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop" },
      { id: "wap5", name: "Garlic Bread Slice", price: 30, description: "Toasted bread brushed with garlic butter", calories: "130-170 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1619531040576-f9416740661b?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "one-slice-pizza",
    name: "One Slice Pizza",
    emoji: "🍕",
    category: "Pizza",
    items: [
      { id: "osp1", name: "Classic Cheese Slice", price: 40, description: "Thin-crust slice topped with melted cheese", calories: "220-280 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop" },
      { id: "osp2", name: "Onion & Capsicum Slice", price: 50, description: "Veg-loaded pizza slice with cheese", calories: "230-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop" },
      { id: "osp3", name: "Paneer Tikka Slice", price: 70, description: "Spicy paneer tikka on cheese pizza", calories: "260-330 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop" },
      { id: "osp4", name: "Mushroom & Corn Slice", price: 60, description: "Cheesy slice topped with mushrooms and sweet corn", calories: "240-310 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop" },
      { id: "osp5", name: "Pepperoni Slice", price: 80, description: "Classic pepperoni-loaded slice", calories: "280-350 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop" },
      { id: "osp6", name: "Chicken Tikka Slice", price: 90, description: "Spicy chicken tikka on a cheesy pizza slice", calories: "270-340 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop" },
      { id: "osp7", name: "Supreme Slice", price: 100, description: "Fully loaded slice with mixed veggies or meats", calories: "300-380 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "gunchiiis-cupcake",
    name: "Gunchiiis Cup Cake & Pastries",
    emoji: "🧁",
    category: "Desserts",
    items: [
      { id: "gc1", name: "Classic Vanilla/Chocolate Cupcake", price: 70, description: "Soft, moist vanilla or chocolate cupcake", calories: "180-230 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1519869325930-281384f9b5ef?w=300&h=200&fit=crop" },
      { id: "gc2", name: "Red Velvet Cupcake", price: 80, description: "Rich red velvet cupcake with cream cheese frosting", calories: "200-250 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=300&h=200&fit=crop" },
      { id: "gc3", name: "Nutella Swirl Cupcake", price: 100, description: "Chocolate cupcake topped with a Nutella swirl", calories: "230-290 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=300&h=200&fit=crop" },
      { id: "gc4", name: "Specialty/Gourmet Cupcake", price: 130, description: "Premium flavored cupcake with rich toppings", calories: "250-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1519869325930-281384f9b5ef?w=300&h=200&fit=crop" },
      { id: "gc5", name: "Mini Cupcakes (Box of 6)", price: 350, description: "Bite-sized assorted cupcakes", calories: "60-80 kcal each", isVeg: true, image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=300&h=200&fit=crop" },
      { id: "gc6", name: "Black Forest Pastry", price: 90, description: "Chocolate sponge with cream & cherries", calories: "250-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop" },
      { id: "gc7", name: "Dutch Truffle Pastry", price: 110, description: "Dense chocolate pastry with truffle ganache", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1606890658317-7d14490b76fd?w=300&h=200&fit=crop" },
      { id: "gc8", name: "Pineapple Pastry", price: 80, description: "Light sponge pastry layered with pineapple cream", calories: "220-280 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop" },
      { id: "gc9", name: "Red Velvet Pastry", price: 120, description: "Rich red velvet slice with cream cheese frosting", calories: "280-340 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=300&h=200&fit=crop" },
      { id: "gc10", name: "Cheesecake Slice", price: 190, description: "Creamy baked cheesecake slice", calories: "320-420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=300&h=200&fit=crop" },
      { id: "gc11", name: "Chocolate Brownie", price: 80, description: "Dense, fudgy chocolate brownie", calories: "250-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "souffle-cake",
    name: "Soufflé Cake Shop",
    emoji: "🎂",
    category: "Cakes",
    items: [
      { id: "scs1", name: "Pineapple / Butterscotch Cake (1kg)", price: 450, description: "Soft cream cake in pineapple or butterscotch flavor", calories: "2500-3200 kcal per kg", isVeg: true, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop" },
      { id: "scs2", name: "Black Forest Cake (1kg)", price: 500, description: "Chocolate sponge cake with cream and cherries", calories: "2800-3500 kcal per kg", isVeg: true, image: "https://images.unsplash.com/photo-1606890658317-7d14490b76fd?w=300&h=200&fit=crop" },
      { id: "scs3", name: "Chocolate Truffle / Fudge Cake (1kg)", price: 600, description: "Rich chocolate cake with fudge layers", calories: "3000-3800 kcal per kg", isVeg: true, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop" },
      { id: "scs4", name: "Red Velvet Cake (1kg)", price: 700, description: "Classic red velvet cake with cream cheese frosting", calories: "3200-4000 kcal per kg", isVeg: true, image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=300&h=200&fit=crop" },
      { id: "scs5", name: "Premium / Designer Cake (1kg)", price: 800, description: "Heavy, rich decorative cake with premium ingredients", calories: "3500-4500 kcal per kg", isVeg: true, image: "https://images.unsplash.com/photo-1535141192574-5d4897c12f96?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "spicy-town",
    name: "Spicy Town Ramen",
    emoji: "🍜",
    category: "Ramen",
    items: [
      { id: "st1", name: "Miso Ramen (Veg)", price: 150, description: "Savory miso broth with noodles and vegetables", calories: "~450 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop" },
      { id: "st2", name: "Shoyu Ramen (Veg)", price: 150, description: "Light soy-based broth with fresh veggies", calories: "~420 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=300&h=200&fit=crop" },
      { id: "st3", name: "Korean Kimchi Ramen (Veg)", price: 160, description: "Spicy, tangy kimchi broth with vegetables", calories: "~480 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop" },
      { id: "st4", name: "Basic Veg Ramen", price: 130, description: "Simple vegetable broth with noodles", calories: "~400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=300&h=200&fit=crop" },
      { id: "st5", name: "Miso Ramen (Non-Veg)", price: 180, description: "Rich miso broth with noodles and meat", calories: "~550 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=300&h=200&fit=crop" },
      { id: "st6", name: "Shoyu Ramen (Non-Veg)", price: 180, description: "Soy-flavored broth with noodles and meat", calories: "~520 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop" },
      { id: "st7", name: "Korean Kimchi Ramen (Non-Veg)", price: 190, description: "Spicy kimchi broth with noodles and meat", calories: "~580 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=300&h=200&fit=crop" },
      { id: "st8", name: "Basic Non-Veg Ramen", price: 160, description: "Classic meat-based broth with noodles", calories: "~500 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "ali-habibi",
    name: "Ali Habibi Kebsa Dhaba",
    emoji: "🍚",
    category: "Middle Eastern",
    items: [
      { id: "ah1", name: "Vegetable Kabsa", price: 300, description: "Aromatic Middle-Eastern rice cooked with mixed veggies & spices", calories: "450-550 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=200&fit=crop" },
      { id: "ah2", name: "Paneer Kabsa", price: 350, description: "Spiced kabsa rice topped with soft paneer cubes", calories: "500-600 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=200&fit=crop" },
      { id: "ah3", name: "Chicken Kabsa (Single)", price: 399, description: "Fragrant kabsa rice served with a juicy chicken piece", calories: "600-750 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=300&h=200&fit=crop" },
      { id: "ah4", name: "Mutton Kabsa", price: 550, description: "Rich, flavorful kabsa rice with tender mutton", calories: "700-900 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=300&h=200&fit=crop" },
      { id: "ah5", name: "Prawn/Fish Kabsa", price: 450, description: "Kabsa rice paired with prawns or fish", calories: "500-650 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300&h=200&fit=crop" },
      { id: "ah6", name: "Chicken Kabsa (Family Pack)", price: 800, description: "Large portion of chicken kabsa for groups", calories: "1600-2000 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "mahalaxmi-thali",
    name: "Mahalaxmi Veg Thali",
    emoji: "🍽️",
    category: "Thali",
    items: [
      { id: "mvt1", name: "Simple / Daily Veg Thali", price: 150, description: "Basic thali with roti, rice, sabzi & dal", calories: "500-650 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop" },
      { id: "mvt2", name: "Special / Unlimited Veg Thali", price: 300, description: "Rich thali with multiple sabzis & extras", calories: "800-1100 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop" },
      { id: "mvt3", name: "Gujarati Thali", price: 400, description: "Traditional Gujarati thali with signature dishes", calories: "900-1200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop" },
      { id: "mvt4", name: "Rajasthani Thali", price: 400, description: "Traditional Rajasthani thali with signature dishes", calories: "900-1200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "malvan-tadka",
    name: "Malvan Tadka",
    emoji: "🐟",
    category: "Seafood",
    items: [
      { id: "mlt1", name: "Basic Fish Thali", price: 250, description: "Fish curry thali with rice & sides", calories: "600-800 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=300&h=200&fit=crop" },
      { id: "mlt2", name: "Premium Fish Thali (Pomfret/Surmai)", price: 500, description: "Luxury fish thali with rich flavors", calories: "700-1000 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300&h=200&fit=crop" },
      { id: "mlt3", name: "Prawns Thali", price: 200, description: "Prawn curry with rice, roti & sides", calories: "650-900 kcal", isVeg: false, image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "kalyan-farsan",
    name: "Kalyan Farsan & Sweet Mart",
    emoji: "🍬",
    category: "Sweets",
    items: [
      { id: "kf1", name: "Jalebi-Fafda Combo", price: 60, description: "Sweet jalebi paired with crispy fafda", calories: "300-380 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1589135233689-8e2c9e2d74b2?w=300&h=200&fit=crop" },
      { id: "kf2", name: "Fafda (100g)", price: 40, description: "Crispy gram-flour sticks", calories: "180-240 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1666190050267-23998fbd3a9e?w=300&h=200&fit=crop" },
      { id: "kf3", name: "Jalebi (100g)", price: 40, description: "Syrup-soaked sweet spirals", calories: "250-320 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1589135233689-8e2c9e2d74b2?w=300&h=200&fit=crop" },
      { id: "kf4", name: "Fafda (1kg)", price: 350, description: "Bulk crispy fafda", calories: "1800-2400 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1666190050267-23998fbd3a9e?w=300&h=200&fit=crop" },
      { id: "kf5", name: "Jalebi (1kg)", price: 400, description: "Bulk syrup-soaked jalebis", calories: "2500-3200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1589135233689-8e2c9e2d74b2?w=300&h=200&fit=crop" },
      { id: "kf6", name: "Khaman Dhokla", price: 40, description: "Soft, fluffy steamed dhokla", calories: "150-250 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&h=200&fit=crop" },
      { id: "kf7", name: "Gathiya", price: 50, description: "Crunchy savory snack made of gram flour", calories: "200-300 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1666190050267-23998fbd3a9e?w=300&h=200&fit=crop" },
      { id: "kf8", name: "Masala Chai", price: 15, description: "Spiced milk tea with rich aroma", calories: "60-120 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop" },
    ]
  },
  {
    id: "big-lotus",
    name: "Big Lotus Fruit Chaat",
    emoji: "🍇",
    category: "Healthy",
    items: [
      { id: "bl1", name: "Simple Fruit Chaat (Small)", price: 30, description: "Light mix of fresh fruits with mild spices", calories: "80-120 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=300&h=200&fit=crop" },
      { id: "bl2", name: "Simple Fruit Chaat (Large)", price: 50, description: "Larger portion of seasoned fruit mix", calories: "140-200 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?w=300&h=200&fit=crop" },
      { id: "bl3", name: "The Citrus Mix", price: 40, description: "Refreshing blend of citrus fruits", calories: "70-110 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=200&fit=crop" },
      { id: "bl4", name: "Melon Delight", price: 30, description: "Sweet and juicy melon mix", calories: "50-80 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=300&h=200&fit=crop" },
      { id: "bl5", name: "Creamy Fruit Salad", price: 60, description: "Fruits combined with sweet cream", calories: "180-250 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=300&h=200&fit=crop" },
      { id: "bl6", name: "Fruit & Nut Special", price: 70, description: "Fruit bowl topped with crunchy nuts", calories: "200-280 kcal", isVeg: true, image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?w=300&h=200&fit=crop" },
    ]
  },
];
