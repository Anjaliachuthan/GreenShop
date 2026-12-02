import React, { useContext } from 'react';
import {
  Image,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { NavigationContext } from '@react-navigation/native';
import { useShop } from '../context/ShopContext';
import { CatalogProduct } from '../screens/CatalogData/catalogData';

export type ProductCardProps = {
  item: CatalogProduct;
  variant?: 'carousel' | 'grid' | 'list';
  onPress?: (item: CatalogProduct) => void;
  style?: StyleProp<ViewStyle>;
};

export function ProductCard({
  item,
  variant = 'carousel',
  onPress,
  style,
}: ProductCardProps) {
  const navigation = useContext(NavigationContext);
  const { favorites, toggleFavorite, addToCart } = useShop();
  const isFav = Boolean(favorites[item.id]);
  const isList = variant === 'list';

  const handlePress = () => {
    if (onPress) {
      onPress(item);
      return;
    }
    if (navigation) {
      navigation.navigate('ProductDetails', { productId: item.id });
      return;
    }
    addToCart(item);
  };

  const favoriteButton = (
    <Pressable
      onPress={() => toggleFavorite(item.id)}
      style={isList ? styles.listFavButton : styles.favButton}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`Toggle favorite for ${item.name}`}>
      <Text style={[styles.heartIcon, isFav && styles.heartActive]}>
        {isFav ? '\u2665' : '\u2661'}
      </Text>
    </Pressable>
  );

  const productDetails = (
    <View style={isList ? styles.listInfo : styles.productInfo}>
      <Text style={styles.productSubtitle} numberOfLines={1}>
        {item.subtitle}
      </Text>
      <Text style={styles.productName} numberOfLines={1}>
        {item.name}
      </Text>
      <View style={styles.priceRow}>
        <Text style={styles.productPrice}>{item.price}</Text>
        {item.oldPrice ? (
          <Text style={styles.productOldPrice}>{item.oldPrice}</Text>
        ) : null}
      </View>
    </View>
  );

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.productCard,
        isList
          ? styles.listCard
          : variant === 'grid'
            ? styles.gridCard
            : styles.carouselCard,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Add ${item.name} to cart`}>
      <View style={isList ? styles.listImageBox : styles.productImageBox}>
        <Image
          source={item.image}
          style={styles.productImage}
          resizeMode="contain"
        />
        {item.discount ? (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discount}</Text>
          </View>
        ) : null}
        {!isList ? favoriteButton : null}
      </View>

      {productDetails}
      {isList ? favoriteButton : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  productCard: {
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEEEC',
    overflow: 'hidden',
  },
  carouselCard: {
    width: 158,
  },
  gridCard: {
    width: '48%',
  },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 12,
  },
  productImageBox: {
    height: 124,
    backgroundColor: '#F7F8F7',
    padding: 8,
    position: 'relative',
  },
  listImageBox: {
    width: 84,
    height: 84,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F7F8F7',
    padding: 6,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FFF1F0',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
  },
  discountText: {
    color: '#E53935',
    fontSize: 11,
    fontWeight: '700',
  },
  favButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listFavButton: {
    padding: 6,
  },
  heartIcon: {
    fontSize: 14,
    color: '#9BA09B',
  },
  heartActive: {
    color: '#E53935',
  },
  productInfo: {
    padding: 10,
  },
  listInfo: {
    flex: 1,
  },
  productSubtitle: {
    fontSize: 11,
    color: '#7A7F7A',
  },
  productName: {
    marginTop: 2,
    fontSize: 13.5,
    fontWeight: '600',
    color: '#181818',
  },
  priceRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  productPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#181818',
  },
  productOldPrice: {
    fontSize: 11,
    color: '#D87A7A',
    textDecorationLine: 'line-through',
  },
});

export default ProductCard;
