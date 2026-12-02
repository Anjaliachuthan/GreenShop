import { ImageSourcePropType } from 'react-native';

export type VerticalKey = 'garden' | 'grocery' | 'restaurant' | 'hardware';

export type SubCategoryItem = {
  id: string;
  label: string;
  screenTitle: string;
  backgroundColor: string;
  image: ImageSourcePropType;
};

export type ProductTag = 'Recommended' | 'Popular' | 'Trending';

export type CatalogProduct = {
  id: string;
  vertical: VerticalKey;
  subCategoryId: string;
  section?: 'plants' | 'groceries';
  subtitle: string;
  name: string;
  fullName?: string;
  price: string;
  numericPrice: number;
  oldPrice?: string;
  discount?: string;
  defaultFavorite?: boolean;
  tags: ProductTag[];
  image: ImageSourcePropType;
  description?: string;
  calories?: string;
  prepTime?: string;
};

export type SignatureCard = {
  id: string;
  title: string;
  image: ImageSourcePropType;
};

export type VerticalConfig = {
  key: VerticalKey;
  storeName: string;
  heroPrefix: string;
  heroItalic: string;
  heroOverlayColor: string;
  heroImage: ImageSourcePropType;
  searchPlaceholder: string;
  subCategories: SubCategoryItem[];
  signatureTitle: string;
  signatureCards: SignatureCard[];
  trendyTitle: string;
  promoBannerText: string;
  promoBannerImage: ImageSourcePropType;
  defaultListingTitle: string;
};

const PLANT_HERO_IMG = require('../../assets/onboard1.png');
const GROCERY_HERO_IMG = require('../../assets/grocery_banner.png');
const RESTAURANT_HERO_IMG = require('../../assets/onboard3.png');
const TOOLS_HERO_IMG = require('../../assets/onboard4.png');

const SPIDER_PLANT_IMG = require('../../assets/Spider Plant 1.png');
const ECHEVERIA_IMG = require('../../assets/echeveria.png');
const FICUS_IMG = require('../../assets/ficus.png');

const BANANA_IMG = require('../../assets/Banana 1.png');
const CABBAGE_IMG = require('../../assets/cabbage.png');
const PINEAPPLE_IMG = require('../../assets/pineaaple.png');
const GROCERY_BANNER_IMG = require('../../assets/grocery_banner.png');
const MAIN_BANNER_IMG = require('../../assets/banner.png');

const PIZZA_IMG = require('../../assets/pizza.png');
const BURGER_IMG = require('../../assets/burger.png');
const TACO_IMG = require('../../assets/Taco.png');
const RESTAURANT_BANNER_IMG = require('../../assets/restuarant_banner.png');

const POWER_TOOLS_IMG = require('../../assets/Power tools.png');
const WRENCH_SET_IMG = require('../../assets/wrench_settool.png');
const RIVET_GUN_IMG = require('../../assets/river_gun.png');
const HARDWARE_BANNER_IMG = require('../../assets/hardwaretool_banner.png');

export const VERTICAL_CONFIGS: Record<VerticalKey, VerticalConfig> = {
  garden: {
    key: 'garden',
    storeName: 'Green Shop Garden',
    heroPrefix: 'Grab Our\nExclusive Plants',
    heroItalic: 'Discounts Now!',
    heroOverlayColor: 'rgba(26, 52, 16, 0.45)',
    heroImage: PLANT_HERO_IMG,
    searchPlaceholder: "Search for 'Indoor Plants'",
    subCategories: [
      {
        id: 'indoor',
        label: 'Indoor',
        screenTitle: 'Indoor Plants',
        backgroundColor: '#F3F2FB',
        image: SPIDER_PLANT_IMG,
      },
      {
        id: 'outdoor',
        label: 'Outdoor',
        screenTitle: 'Outdoor Plants',
        backgroundColor: '#FDF1EA',
        image: FICUS_IMG,
      },
      {
        id: 'flower',
        label: 'Flower',
        screenTitle: 'Flowers',
        backgroundColor: '#FEF6E8',
        image: ECHEVERIA_IMG,
      },
      {
        id: 'pots',
        label: 'Pots',
        screenTitle: 'Pots & Planters',
        backgroundColor: '#EAF6FA',
        image: ECHEVERIA_IMG,
      },
    ],
    signatureTitle: 'Green Shop Signature Plants',
    signatureCards: [
      {
        id: 'sig-plant-1',
        title: 'Monstera & Tropical Leaves',
        image: PLANT_HERO_IMG,
      },
      {
        id: 'sig-plant-2',
        title: 'Air-Purifying Succulents',
        image: FICUS_IMG,
      },
    ],
    trendyTitle: 'Trendy House Plants',
    promoBannerText: 'Starts with up to\n40% off selected\nplants and\naccessories',
    promoBannerImage: PLANT_HERO_IMG,
    defaultListingTitle: 'Indoor Plants',
  },
  grocery: {
    key: 'grocery',
    storeName: 'Green Shop Grocery',
    heroPrefix: 'Grab Our\nExclusive Grocery',
    heroItalic: 'Discounts Now!',
    heroOverlayColor: 'rgba(24, 34, 20, 0.48)',
    heroImage: GROCERY_HERO_IMG,
    searchPlaceholder: "Search for 'Vegetables'",
    subCategories: [
      {
        id: 'vegetables',
        label: 'Vegetables',
        screenTitle: 'Vegetables',
        backgroundColor: '#F3F2FB',
        image: CABBAGE_IMG,
      },
      {
        id: 'fruits',
        label: 'Fruits',
        screenTitle: 'Fruits',
        backgroundColor: '#FDF1EA',
        image: BANANA_IMG,
      },
      {
        id: 'meats',
        label: 'Meats',
        screenTitle: 'Meats',
        backgroundColor: '#FEF6E8',
        image: PINEAPPLE_IMG,
      },
      {
        id: 'dairy',
        label: 'Dairy',
        screenTitle: 'Dairy',
        backgroundColor: '#EAF6FA',
        image: GROCERY_BANNER_IMG,
      },
    ],
    signatureTitle: 'Green Shop Fresh Groceries',
    signatureCards: [
      {
        id: 'sig-groc-1',
        title: 'Farm-Fresh Daily Harvest',
        image: GROCERY_BANNER_IMG,
      },
      {
        id: 'sig-groc-2',
        title: 'Organic Tropical Fruits',
        image: MAIN_BANNER_IMG,
      },
    ],
    trendyTitle: 'Fresh Produce Picks',
    promoBannerText: 'Starts with up to\n40% off selected\ngroceries and\nproduce',
    promoBannerImage: GROCERY_BANNER_IMG,
    defaultListingTitle: 'Vegetables',
  },
  restaurant: {
    key: 'restaurant',
    storeName: 'Green Shop Restaurant',
    heroPrefix: 'Grab Our\nExclusive Dishes',
    heroItalic: 'Discounts Now!',
    heroOverlayColor: 'rgba(34, 24, 16, 0.5)',
    heroImage: RESTAURANT_HERO_IMG,
    searchPlaceholder: "Search for 'Burgers'",
    subCategories: [
      {
        id: 'sweets',
        label: 'Sweets',
        screenTitle: 'Sweets',
        backgroundColor: '#F3F2FB',
        image: PINEAPPLE_IMG,
      },
      {
        id: 'beverages',
        label: 'Beverages',
        screenTitle: 'Beverages',
        backgroundColor: '#FDF1EA',
        image: BANANA_IMG,
      },
      {
        id: 'sushi',
        label: 'Sushi',
        screenTitle: 'Sushi',
        backgroundColor: '#FEF6E8',
        image: PIZZA_IMG,
      },
      {
        id: 'fast-foods',
        label: 'Fast Foods',
        screenTitle: 'Fast Foods',
        backgroundColor: '#EAF6FA',
        image: TACO_IMG,
      },
    ],
    signatureTitle: 'Green Shop Signature Dishes',
    signatureCards: [
      {
        id: 'sig-rest-1',
        title: 'Fried chicken with vegetables',
        image: RESTAURANT_BANNER_IMG,
      },
      {
        id: 'sig-rest-2',
        title: 'Woodfired Artisan Pizzas',
        image: PIZZA_IMG,
      },
    ],
    trendyTitle: 'Popular Dishes',
    promoBannerText: 'Starts with up to\n40% off selected\ndishes and\ncombos',
    promoBannerImage: RESTAURANT_BANNER_IMG,
    defaultListingTitle: 'Fast Foods',
  },
  hardware: {
    key: 'hardware',
    storeName: 'Green Shop Hardware',
    heroPrefix: 'Grab Our\nExclusive Tools',
    heroItalic: 'Discounts Now!',
    heroOverlayColor: 'rgba(28, 24, 20, 0.52)',
    heroImage: TOOLS_HERO_IMG,
    searchPlaceholder: "Search for 'Power Tools'",
    subCategories: [
      {
        id: 'power',
        label: 'Power',
        screenTitle: 'Tools',
        backgroundColor: '#F3F2FB',
        image: POWER_TOOLS_IMG,
      },
      {
        id: 'electrical',
        label: 'Electrical',
        screenTitle: 'Electrical Tools',
        backgroundColor: '#FDF1EA',
        image: HARDWARE_BANNER_IMG,
      },
      {
        id: 'welding',
        label: 'Welding',
        screenTitle: 'Welding Gear',
        backgroundColor: '#FEF6E8',
        image: RIVET_GUN_IMG,
      },
      {
        id: 'safety',
        label: 'Safety',
        screenTitle: 'Safety Equipment',
        backgroundColor: '#EAF6FA',
        image: WRENCH_SET_IMG,
      },
    ],
    signatureTitle: 'Green Shop Signature Tools',
    signatureCards: [
      {
        id: 'sig-hw-1',
        title: 'Cordless Screwdriver',
        image: HARDWARE_BANNER_IMG,
      },
      {
        id: 'sig-hw-2',
        title: 'Heavy-Duty Wrench Kits',
        image: WRENCH_SET_IMG,
      },
    ],
    trendyTitle: 'Top Rated Tools',
    promoBannerText: 'Starts with up to\n40% off selected\ntools and\naccessories',
    promoBannerImage: HARDWARE_BANNER_IMG,
    defaultListingTitle: 'Tools',
  },
};

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  // Garden products
  {
    id: 'plant-1',
    vertical: 'garden',
    subCategoryId: 'indoor',
    section: 'plants',
    subtitle: 'Crassulaceae',
    name: 'Echeveria Indoor...',
    fullName: 'Echeveria Indoor Plant',
    price: 'QAR 75.17',
    numericPrice: 75.17,
    oldPrice: 'QAR 80.17',
    discount: '10%',
    defaultFavorite: true,
    tags: ['Recommended', 'Popular'],
    image: ECHEVERIA_IMG,
    description:
      'Low-maintenance Echeveria succulent potted in a geometric white ceramic planter, ideal for desks, sunlit windowsills, and modern living spaces.',
  },
  {
    id: 'plant-2',
    vertical: 'garden',
    subCategoryId: 'indoor',
    section: 'plants',
    subtitle: 'Moraceae',
    name: 'Ficus Robusta Tree...',
    fullName: 'Ficus Robusta Tree',
    price: 'QAR 100.15',
    numericPrice: 100.15,
    defaultFavorite: false,
    tags: ['Recommended', 'Trending'],
    image: FICUS_IMG,
    description:
      'Lush variegated Ficus robusta indoor tree in a textured charcoal pot that naturally brightens rooms and helps purify indoor air.',
  },
  {
    id: 'plant-3',
    vertical: 'garden',
    subCategoryId: 'outdoor',
    section: 'plants',
    subtitle: 'Asparagaceae',
    name: 'Spider Plant Pot',
    fullName: 'Spider Plant Pot',
    price: 'QAR 65.00',
    numericPrice: 65,
    oldPrice: 'QAR 72.00',
    discount: '10%',
    defaultFavorite: false,
    tags: ['Recommended', 'Popular', 'Trending'],
    image: SPIDER_PLANT_IMG,
    description:
      'Vibrant green Spider Plant thriving in a sleek white pot, resilient for both shaded patios and bright indoor corners.',
  },
  {
    id: 'plant-4',
    vertical: 'garden',
    subCategoryId: 'flower',
    subtitle: 'Spathiphyllum',
    name: 'Peace Lily Bloom',
    fullName: 'Peace Lily Bloom',
    price: 'QAR 88.00',
    numericPrice: 88,
    oldPrice: 'QAR 95.00',
    discount: '10%',
    tags: ['Recommended', 'Popular'],
    image: FICUS_IMG,
  },
  {
    id: 'plant-5',
    vertical: 'garden',
    subCategoryId: 'pots',
    subtitle: 'Ceramic',
    name: 'Geometric Planter Pot',
    fullName: 'Geometric Planter Pot',
    price: 'QAR 45.00',
    numericPrice: 45,
    tags: ['Recommended', 'Trending'],
    image: ECHEVERIA_IMG,
  },

  // Grocery products
  {
    id: 'grocery-1',
    vertical: 'grocery',
    subCategoryId: 'vegetables',
    section: 'groceries',
    subtitle: 'Fresh Fruit',
    name: 'Juice Smoothie Pin...',
    fullName: 'Juice Smoothie Pineapple',
    price: 'QAR 75.17',
    numericPrice: 75.17,
    oldPrice: 'QAR 80.17',
    discount: '10%',
    defaultFavorite: true,
    tags: ['Recommended', 'Popular'],
    image: PINEAPPLE_IMG,
    calories: '82 Kcal',
    prepTime: '5-10 Min',
    description:
      'Sweet golden pineapple harvested at peak ripeness, perfect for fresh juices, smoothies, fruit platters, and tropical recipes.',
  },
  {
    id: 'grocery-2',
    vertical: 'grocery',
    subCategoryId: 'vegetables',
    subtitle: 'Organic Greens',
    name: 'Iceberg Lettuce Org...',
    fullName: 'Iceberg Lettuce Organic',
    price: 'QAR 100.15',
    numericPrice: 100.15,
    tags: ['Recommended', 'Trending'],
    image: CABBAGE_IMG,
    calories: '25 Kcal',
    prepTime: '5-10 Min',
    description:
      'Crisp organic iceberg lettuce head grown without synthetic pesticides for refreshing salads, wraps, and sandwiches.',
  },
  {
    id: 'grocery-3',
    vertical: 'grocery',
    subCategoryId: 'fruits',
    section: 'groceries',
    subtitle: 'Fresh Fruit',
    name: 'Cavendish Banan...',
    fullName: 'Cavendish Banana Bunch',
    price: 'QAR 80.17',
    numericPrice: 80.17,
    tags: ['Recommended', 'Popular'],
    image: BANANA_IMG,
    calories: '105 Kcal',
    prepTime: '5-10 Min',
    description:
      'Naturally sweet Cavendish bananas packed with potassium and energy for breakfast bowls, smoothies, and healthy snacking.',
  },
  {
    id: 'grocery-4',
    vertical: 'grocery',
    subCategoryId: 'meats',
    subtitle: 'Fresh Harvest',
    name: 'Mixed Produce Basket',
    fullName: 'Mixed Produce Basket',
    price: 'QAR 62.50',
    numericPrice: 62.5,
    oldPrice: 'QAR 70.00',
    discount: '10%',
    tags: ['Recommended', 'Trending'],
    image: GROCERY_BANNER_IMG,
    calories: '120 Kcal',
    prepTime: '10-15 Min',
  },
  {
    id: 'grocery-5',
    vertical: 'grocery',
    subCategoryId: 'dairy',
    subtitle: 'Farm Fresh',
    name: 'Crisp Garden Greens',
    fullName: 'Crisp Garden Greens',
    price: 'QAR 24.00',
    numericPrice: 24,
    tags: ['Recommended', 'Popular', 'Trending'],
    image: CABBAGE_IMG,
    calories: '30 Kcal',
    prepTime: '5-10 Min',
  },

  // Restaurant products
  {
    id: 'rest-1',
    vertical: 'restaurant',
    subCategoryId: 'fast-foods',
    section: 'groceries',
    subtitle: 'Fast Food',
    name: 'Sausage Pizza',
    fullName: 'Sausage Pizza',
    price: 'QAR 75.17',
    numericPrice: 75.17,
    oldPrice: 'QAR 80.17',
    discount: '10%',
    defaultFavorite: true,
    tags: ['Recommended', 'Popular'],
    image: PIZZA_IMG,
    calories: '280 Kcal',
    prepTime: '10-15 Min',
    description:
      'Stone-baked golden crust topped with rich tomato sauce, melted mozzarella, and savory seasoned sausage slices.',
  },
  {
    id: 'rest-2',
    vertical: 'restaurant',
    subCategoryId: 'fast-foods',
    subtitle: 'Fast Food',
    name: 'Cheese Burger Wh...',
    fullName: 'Cheese Burger Whopper',
    price: 'QAR 80.17',
    numericPrice: 80.17,
    tags: ['Recommended', 'Trending'],
    image: BURGER_IMG,
    calories: '150 Kcal',
    prepTime: '5-10 Min',
    description:
      'A hamburger (or simply a burger) consists of fillings—usually a patty of ground meat, typically beef—placed inside a sliced bun or bread roll. The patties are often served with cheese, lettuce, tomato, onion, pickles, or chilis with condiments such as ketchup, mustard, mayonnaise, or special sauce on sesame seed buns.',
  },
  {
    id: 'rest-3',
    vertical: 'restaurant',
    subCategoryId: 'sweets',
    subtitle: 'Street Kitchen',
    name: 'Crunchy Garden Taco',
    fullName: 'Crunchy Garden Taco',
    price: 'QAR 32.00',
    numericPrice: 32,
    oldPrice: 'QAR 36.00',
    discount: '10%',
    tags: ['Recommended', 'Popular'],
    image: TACO_IMG,
    calories: '190 Kcal',
    prepTime: '5-10 Min',
  },
  {
    id: 'rest-4',
    vertical: 'restaurant',
    subCategoryId: 'beverages',
    subtitle: 'Fresh Bar',
    name: 'Pineapple Fizz Juice',
    fullName: 'Pineapple Fizz Juice',
    price: 'QAR 26.00',
    numericPrice: 26,
    tags: ['Recommended', 'Trending'],
    image: PINEAPPLE_IMG,
    calories: '95 Kcal',
    prepTime: '5 Min',
  },
  {
    id: 'rest-5',
    vertical: 'restaurant',
    subCategoryId: 'sushi',
    subtitle: 'Chef Kitchen',
    name: 'Fried Chicken Platter',
    fullName: 'Fried Chicken Platter',
    price: 'QAR 94.00',
    numericPrice: 94,
    oldPrice: 'QAR 105.00',
    discount: '10%',
    tags: ['Recommended', 'Popular', 'Trending'],
    image: RESTAURANT_BANNER_IMG,
    calories: '320 Kcal',
    prepTime: '15-20 Min',
  },

  // Hardware / Tools products
  {
    id: 'hw-1',
    vertical: 'hardware',
    subCategoryId: 'power',
    subtitle: 'Hand Tool',
    name: 'Wrench Set Tool',
    fullName: 'Wrench Set Tool',
    price: 'QAR 75.17',
    numericPrice: 75.17,
    oldPrice: 'QAR 80.17',
    discount: '10%',
    defaultFavorite: true,
    tags: ['Recommended', 'Popular'],
    image: WRENCH_SET_IMG,
    description:
      'Precision chrome-vanadium hex and Torx wrench set with color-coded organizers for automotive, bicycle, and workshop tasks.',
  },
  {
    id: 'hw-2',
    vertical: 'hardware',
    subCategoryId: 'power',
    subtitle: 'Hand Tool',
    name: 'Rivet Gun',
    fullName: 'Rivet Gun',
    price: 'QAR 80.17',
    numericPrice: 80.17,
    tags: ['Recommended', 'Trending'],
    image: RIVET_GUN_IMG,
    description:
      'Heavy-duty hand riveter with ergonomic non-slip green grips and interchangeable nosepieces for sheet metal and fabrication work.',
  },
  {
    id: 'hw-3',
    vertical: 'hardware',
    subCategoryId: 'electrical',
    subtitle: 'Electrical Tool',
    name: 'Cordless Screwdriver',
    fullName: 'Cordless Screwdriver',
    price: 'QAR 100.00',
    numericPrice: 100,
    oldPrice: 'QAR 115.00',
    discount: '10%',
    tags: ['Recommended', 'Popular'],
    image: POWER_TOOLS_IMG,
    description:
      'High-torque cordless screwdriver engineered for precision fastening, furniture assembly, and everyday workshop repairs with long-lasting lithium battery life.',
  },
  {
    id: 'hw-4',
    vertical: 'hardware',
    subCategoryId: 'welding',
    subtitle: 'Workshop',
    name: 'Circular Power Saw',
    fullName: 'Circular Power Saw',
    price: 'QAR 112.00',
    numericPrice: 112,
    tags: ['Recommended', 'Trending'],
    image: POWER_TOOLS_IMG,
  },
  {
    id: 'hw-5',
    vertical: 'hardware',
    subCategoryId: 'safety',
    subtitle: 'Pro Kit',
    name: 'Precision Hex Kit',
    fullName: 'Precision Hex Kit',
    price: 'QAR 48.00',
    numericPrice: 48,
    oldPrice: 'QAR 55.00',
    discount: '10%',
    tags: ['Recommended', 'Popular', 'Trending'],
    image: WRENCH_SET_IMG,
  },
];
