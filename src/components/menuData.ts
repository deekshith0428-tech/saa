export interface MenuItem {
  name: string;
  price: string;
  desc: string;
  image: string;
  veg: boolean;
}

export interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
}

// Pexels food images - real, working URLs
const img = {
  vegPizza: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=600',
  chickenPizza: 'https://images.pexels.com/photos/845811/pexels-photo-845811.jpeg?auto=compress&cs=tinysrgb&w=600',
  pepperoniPizza: 'https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?auto=compress&cs=tinysrgb&w=600',
  margherita: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
  vegBurger: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600',
  chickenBurger: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=600',
  hotDog: 'https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg?auto=compress&cs=tinysrgb&w=600',
  frankie: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=600',
  sandwich: 'https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg?auto=compress&cs=tinysrgb&w=600',
  fries: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=600',
  periPeriFries: 'https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=600',
  mojito: 'https://images.pexels.com/photos/3121458/pexels-photo-3121458.jpeg?auto=compress&cs=tinysrgb&w=600',
  blueMojito: 'https://images.pexels.com/photos/969679/pexels-photo-969679.jpeg?auto=compress&cs=tinysrgb&w=600',
  shake: 'https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg?auto=compress&cs=tinysrgb&w=600',
  chocShake: 'https://images.pexels.com/photos/8878518/pexels-photo-8878518.jpeg?auto=compress&cs=tinysrgb&w=600',
  iceCream: 'https://images.pexels.com/photos/45202/pexels-photo-45202.jpeg?auto=compress&cs=tinysrgb&w=600',
  lavaCake: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600',
  tacos: 'https://images.pexels.com/photos/2092507/pexels-photo-2092507.jpeg?auto=compress&cs=tinysrgb&w=600',
  egg: 'https://images.pexels.com/photos/5409010/pexels-photo-5409010.jpeg?auto=compress&cs=tinysrgb&w=600',
  quickBite: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crispy-deep-fried-60616.jpeg?auto=compress&cs=tinysrgb&w=600',
  paneerPizza: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=600',
  tikkaPizza: 'https://images.pexels.com/photos/3779566/pexels-photo-3779566.jpeg?auto=compress&cs=tinysrgb&w=600',
  specialPizza: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=600',
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'pizzas',
    label: 'Pizzas',
    emoji: '🍕',
    items: [
      { name: 'Margherita Pizza', price: '₹120', desc: 'Classic pizza with tangy tomato sauce and melted mozzarella.', image: img.margherita, veg: true },
      { name: 'Chicken Cheese Pizza', price: '₹160', desc: 'Cheesy chicken pizza topped with premium mozzarella.', image: img.chickenPizza, veg: false },
      { name: 'Paneer Tikka Pizza', price: '₹180', desc: 'Spiced paneer tikka cubes over a rich cheesy base.', image: img.paneerPizza, veg: true },
      { name: 'Chicken Tikka Pizza', price: '₹200', desc: 'Tandoori-style chicken tikka with onions and capsicum.', image: img.tikkaPizza, veg: false },
      { name: 'Special Chicken Pizza', price: '₹240', desc: 'Our signature loaded chicken pizza with extra cheese.', image: img.specialPizza, veg: false },
      { name: 'Veggie Delight Pizza', price: '₹150', desc: 'Loaded with fresh peppers, corn, olives and cheese.', image: img.vegPizza, veg: true },
    ],
  },
  {
    id: 'burgers',
    label: 'Burgers',
    emoji: '🍔',
    items: [
      { name: 'Veg Cheese Burger', price: '₹90', desc: 'Crispy veg patty with melted cheese and fresh veggies.', image: img.vegBurger, veg: true },
      { name: 'Chicken Burger', price: '₹120', desc: 'Juicy grilled chicken patty with secret house sauce.', image: img.chickenBurger, veg: false },
      { name: 'Chicken Cheese Burger', price: '₹140', desc: 'Double cheese chicken burger with crunchy lettuce.', image: img.chickenBurger, veg: false },
      { name: 'Aloo Tikki Burger', price: '₹70', desc: 'Spiced potato patty with tangy chutneys and onions.', image: img.vegBurger, veg: true },
    ],
  },
  {
    id: 'hotdogs',
    label: 'Hot Dogs',
    emoji: '🌭',
    items: [
      { name: 'Classic Veg Hot Dog', price: '₹80', desc: 'Grilled veg sausage in a soft bun with mustard.', image: img.hotDog, veg: true },
      { name: 'Chicken Hot Dog', price: '₹110', desc: 'Plump chicken sausage topped with onion and sauce.', image: img.hotDog, veg: false },
      { name: 'Cheese Hot Dog', price: '₹130', desc: 'Loaded with molten cheese and crispy onion bits.', image: img.hotDog, veg: false },
    ],
  },
  {
    id: 'frankies',
    label: 'Frankies',
    emoji: '🌯',
    items: [
      { name: 'Veg Frankie', price: '₹70', desc: 'Spiced veg filling wrapped in a soft flaky paratha.', image: img.frankie, veg: true },
      { name: 'Chicken Frankie', price: '₹100', desc: 'Tangy chicken roll with onions and signature masala.', image: img.frankie, veg: false },
      { name: 'Paneer Frankie', price: '₹90', desc: 'Grilled paneer chunks wrapped with mint chutney.', image: img.frankie, veg: true },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    emoji: '🥪',
    items: [
      { name: 'Veg Club Sandwich', price: '₹90', desc: 'Triple layered sandwich with fresh veggies and cheese.', image: img.sandwich, veg: true },
      { name: 'Grilled Cheese Sandwich', price: '₹80', desc: 'Toasted bread overflowing with gooey melted cheese.', image: img.sandwich, veg: true },
      { name: 'Chicken Sandwich', price: '₹120', desc: 'Loaded chicken sandwich with crunchy vegetables.', image: img.sandwich, veg: false },
    ],
  },
  {
    id: 'fries',
    label: 'French Fries',
    emoji: '🍟',
    items: [
      { name: 'Classic Salted Fries', price: '₹60', desc: 'Golden crispy fries sprinkled with sea salt.', image: img.fries, veg: true },
      { name: 'Peri Peri Fries', price: '₹80', desc: 'Spicy peri peri seasoned crispy potato fries.', image: img.periPeriFries, veg: true },
      { name: 'Cheese Loaded Fries', price: '₹100', desc: 'Fries smothered in molten cheese and herbs.', image: img.fries, veg: true },
    ],
  },
  {
    id: 'mojitos',
    label: 'Mojitos',
    emoji: '🍹',
    items: [
      { name: 'Blue Virgin Mojito', price: '₹70', desc: 'Refreshing blue curaçao mocktail with mint and lime.', image: img.blueMojito, veg: true },
      { name: 'Classic Lemon Mojito', price: '₹60', desc: 'Zesty lemon and mint cooler served chilled.', image: img.mojito, veg: true },
      { name: 'Strawberry Mojito', price: '₹80', desc: 'Sweet strawberry mojito with fizzy soda and mint.', image: img.mojito, veg: true },
    ],
  },
  {
    id: 'shakes',
    label: 'Milk Shakes',
    emoji: '🥤',
    items: [
      { name: 'Chocolate Thick Shake', price: '₹100', desc: 'Rich creamy chocolate shake topped with whipped cream.', image: img.chocShake, veg: true },
      { name: 'Vanilla Milk Shake', price: '₹80', desc: 'Classic vanilla shake, thick and deliciously smooth.', image: img.shake, veg: true },
      { name: 'Strawberry Shake', price: '₹90', desc: 'Fresh strawberry blended shake with ice cream.', image: img.shake, veg: true },
    ],
  },
  {
    id: 'icecream',
    label: 'Ice Cream',
    emoji: '🍦',
    items: [
      { name: 'Vanilla Ice Cream', price: '₹50', desc: 'Creamy classic vanilla ice cream scooped fresh.', image: img.iceCream, veg: true },
      { name: 'Chocolate Ice Cream', price: '₹60', desc: 'Rich chocolate ice cream for the sweet tooth.', image: img.iceCream, veg: true },
      { name: 'Sundae Special', price: '₹120', desc: 'Loaded sundae with nuts, sauce and ice cream.', image: img.iceCream, veg: true },
    ],
  },
  {
    id: 'lavacake',
    label: 'Lava Cake',
    emoji: '🍰',
    items: [
      { name: 'Chocolate Lava Cake', price: '₹90', desc: 'Warm cake with a molten chocolate centre. Pure bliss.', image: img.lavaCake, veg: true },
      { name: 'Choco Lava With Ice Cream', price: '₹130', desc: 'Lava cake served with a scoop of vanilla ice cream.', image: img.lavaCake, veg: true },
    ],
  },
  {
    id: 'tacos',
    label: 'Tacos',
    emoji: '🌮',
    items: [
      { name: 'Veg Taco', price: '₹90', desc: 'Crispy taco shell with spiced veg filling and salsa.', image: img.tacos, veg: true },
      { name: 'Chicken Taco', price: '₹120', desc: 'Loaded chicken taco with cheese and fresh salsa.', image: img.tacos, veg: false },
    ],
  },
  {
    id: 'egg',
    label: 'Egg Items',
    emoji: '🥚',
    items: [
      { name: 'Egg Burger', price: '₹80', desc: 'Fried egg patty burger with onion and house sauce.', image: img.egg, veg: false },
      { name: 'Omelette Sandwich', price: '₹70', desc: 'Fluffy omelette stuffed in toasted bread slices.', image: img.egg, veg: false },
      { name: 'Egg Frankie', price: '₹90', desc: 'Spiced egg roll wrapped with onions and chutney.', image: img.egg, veg: false },
    ],
  },
  {
    id: 'quickbites',
    label: 'Quick Bites',
    emoji: '🍗',
    items: [
      { name: 'Crispy Fried Chicken', price: '₹150', desc: 'Golden fried chicken pieces with secret spices.', image: img.quickBite, veg: false },
      { name: 'Chicken Nuggets', price: '₹110', desc: 'Bite-sized crunchy chicken nuggets with dip.', image: img.quickBite, veg: false },
      { name: 'Wings Special', price: '₹180', desc: 'Spicy chicken wings tossed in peri peri sauce.', image: img.quickBite, veg: false },
    ],
  },
];
