import React from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import ProductDetailsView from '../../components/ProductDetailsView';
import { RootStackParamList } from '../../navigation/types';
import { CATALOG_PRODUCTS } from '../CatalogData/catalogData';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ProductDetails'
>;
type DetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

export function ProductDetailsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<DetailsRouteProp>();

  const product =
    CATALOG_PRODUCTS.find(item => item.id === route.params?.productId) ??
    CATALOG_PRODUCTS[0];

  return (
    <ProductDetailsView
      product={product}
      onBack={() => navigation.goBack()}
      onOpenCart={() => navigation.navigate('Dashboard', { initialTab: 'My Cart' })}
    />
  );
}

export default ProductDetailsScreen;
