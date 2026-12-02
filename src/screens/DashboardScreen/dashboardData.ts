import { ImageSourcePropType } from 'react-native';
import { VerticalKey } from '../CatalogData/catalogData';

export type CategoryItem = {
  id: VerticalKey;
  title: string;
  backgroundColor: string;
  image: ImageSourcePropType;
};

export type PromoCard = {
  id: string;
  vertical: VerticalKey;
  title?: string;
  image: ImageSourcePropType;
};

export const PROMO_CARDS: PromoCard[] = [
  {
    id: 'promo-1',
    vertical: 'grocery',
    image: require('../../assets/banner.png'),
  },
  {
    id: 'promo-2',
    vertical: 'restaurant',
    image: require('../../assets/restuarant_banner.png'),
  },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'garden',
    title: 'Green Shop\nGarden',
    backgroundColor: '#F3F2FB',
    image: require('../../assets/Spider Plant 1.png'),
  },
  {
    id: 'grocery',
    title: 'Green Shop\nGrocery',
    backgroundColor: '#FDF1EA',
    image: require('../../assets/Banana 1.png'),
  },
  {
    id: 'restaurant',
    title: 'Green Shop\nRestaurant',
    backgroundColor: '#FEF6E8',
    image: require('../../assets/Taco.png'),
  },
  {
    id: 'hardware',
    title: 'Green Shop\nHardware',
    backgroundColor: '#EAF6FA',
    image: require('../../assets/Power tools.png'),
  },
];
