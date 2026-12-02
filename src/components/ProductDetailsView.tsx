import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from './BackButton';
import { useShop } from '../context/ShopContext';
import { CatalogProduct } from '../screens/CatalogData/catalogData';

type ProductDetailsViewProps = {
  product: CatalogProduct;
  onBack: () => void;
  onOpenCart: () => void;
};

const PLANT_SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const;

const DEFAULT_DESCRIPTION =
  'Freshly curated by Green Shop for top quality, everyday convenience, and reliable delivery straight to your door.';

function toTitleCase(value: string): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function ProductDetailsView({
  product,
  onBack,
  onOpenCart,
}: ProductDetailsViewProps) {
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite, addToCart, totalCartItems, showModal } =
    useShop();

  const [quantity, setQuantity] = useState(1);
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [selectedSize, setSelectedSize] = useState<(typeof PLANT_SIZES)[number]>('M');

  const isFav = Boolean(favorites[product.id]);
  const isFood =
    product.vertical === 'restaurant' || product.vertical === 'grocery';
  const isPlant = product.vertical === 'garden';

  const displayName = toTitleCase(product.fullName || product.name);
  const fullDescription = product.description || DEFAULT_DESCRIPTION;
  const previewText =
    expanded || fullDescription.length <= 170
      ? fullDescription
      : fullDescription.slice(0, 170);
  const totalPrice = (product.numericPrice * quantity).toFixed(2);
  const thumbnails = [product.image, product.image, product.image];

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showModal(
      'Added to Cart',
      `${quantity} × ${displayName} added to My Cart.`,
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroContainer}>
          <View style={styles.heroImageWrapper}>
            <Image
              source={thumbnails[selectedThumb]}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </View>

          <View
            style={[
              styles.topBar,
              { paddingTop: Math.max(insets.top + 10, 26) },
            ]}>
            <BackButton onPress={onBack} />

            <Pressable
              onPress={onOpenCart}
              style={styles.cartCircleButton}
              accessibilityRole="button"
              accessibilityLabel="Open Cart">
              <View style={styles.bagIconBox}>
                <View style={styles.bagHandle} />
                <View style={styles.bagBody} />
              </View>
              {totalCartItems > 0 ? (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{totalCartItems}</Text>
                </View>
              ) : null}
            </Pressable>
          </View>

          <View style={styles.heroBottomControls}>
            <View style={styles.thumbStrip}>
              {thumbnails.map((img, idx) => (
                <Pressable
                  key={`thumb-${idx}`}
                  onPress={() => setSelectedThumb(idx)}
                  style={[
                    styles.thumbBox,
                    selectedThumb === idx && styles.thumbBoxActive,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`Preview image ${idx + 1}`}>
                  <Image
                    source={img}
                    style={styles.thumbImage}
                    resizeMode="contain"
                  />
                </Pressable>
              ))}
            </View>

            <View style={styles.qtyPill}>
              <Pressable
                onPress={() => setQuantity(prev => Math.max(1, prev - 1))}
                hitSlop={8}
                style={styles.qtyControl}
                accessibilityRole="button"
                accessibilityLabel="Decrease quantity">
                <Text style={styles.qtyControlText}>-</Text>
              </Pressable>
              <Text style={styles.qtyValue}>{quantity}</Text>
              <Pressable
                onPress={() => setQuantity(prev => prev + 1)}
                hitSlop={8}
                style={styles.qtyControl}
                accessibilityRole="button"
                accessibilityLabel="Increase quantity">
                <Text style={styles.qtyControlText}>+</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.titleRow}>
            <View style={styles.titleCol}>
              <Text style={styles.title}>{displayName}</Text>
              <Text style={styles.subtitle}>{product.subtitle}</Text>
            </View>

            <Pressable
              onPress={() => toggleFavorite(product.id)}
              style={styles.favCircle}
              accessibilityRole="button"
              accessibilityLabel="Toggle favorite">
              <Text style={[styles.heartIcon, isFav && styles.heartActive]}>
                {isFav ? '\u2665' : '\u2661'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.deliveryRow}>
            <View style={styles.boltCircle}>
              <Text style={styles.boltText}>{'\u26A1'}</Text>
            </View>
            <Text style={styles.deliveryText}>Available on fast delivery</Text>
          </View>

          {isFood ? (
            <View style={styles.foodMetaRow}>
              <View style={styles.foodMetaItem}>
                <Text style={styles.foodFlame}>{'\uD83D\uDD25'}</Text>
                <Text style={styles.foodMetaText}>
                  {product.calories || '150 Kcal'}
                </Text>
              </View>
              <View style={styles.foodMetaItem}>
                <View style={styles.clockCircle}>
                  <View style={styles.clockHandV} />
                  <View style={styles.clockHandH} />
                </View>
                <Text style={styles.foodMetaText}>
                  {product.prepTime || '5-10 Min'}
                </Text>
              </View>
            </View>
          ) : null}

          <Text style={styles.description}>
            {previewText}
            {fullDescription.length > 170 ? (
              <Text
                onPress={() => setExpanded(prev => !prev)}
                style={styles.readMore}>
                {expanded ? ' Read Less' : '...Read More'}
              </Text>
            ) : null}
          </Text>

          {isPlant ? (
            <View style={styles.plantExtras}>
              <View style={styles.careRow}>
                <View style={styles.careItem}>
                  <View style={styles.careRing}>
                    <View style={styles.careRingArcTop} />
                    <Text style={styles.careSymbol}>{'\u2600'}</Text>
                  </View>
                  <Text style={styles.careLabel}>Little sun</Text>
                </View>

                <View style={styles.careItem}>
                  <View style={styles.careRing}>
                    <View style={styles.careRingArcFull} />
                    <Text style={styles.careSymbol}>{'\uD83D\uDCA7'}</Text>
                  </View>
                  <Text style={styles.careLabel}>Daily Water</Text>
                </View>

                <View style={styles.careItem}>
                  <View style={styles.careRing}>
                    <View style={styles.careRingArcTop} />
                    <Text style={styles.careSymbol}>{'\uD83C\uDF2C'}</Text>
                  </View>
                  <Text style={styles.careLabel}>Low Wind</Text>
                </View>
              </View>

              <Text style={styles.sizeHeading}>Size</Text>
              <View style={styles.sizeRow}>
                {PLANT_SIZES.map(size => {
                  const isActive = selectedSize === size;
                  return (
                    <Pressable
                      key={size}
                      onPress={() => setSelectedSize(size)}
                      style={[
                        styles.sizePill,
                        isActive && styles.sizePillActive,
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Select size ${size}`}>
                      <Text
                        style={[
                          styles.sizeText,
                          isActive && styles.sizeTextActive,
                        ]}>
                        {size}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom + 10, 18) },
        ]}>
        <View>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalPrice}>QAR {totalPrice}</Text>
        </View>

        <Pressable
          onPress={handleAddToCart}
          style={({ pressed }) => [
            styles.addToCartButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add to Cart">
          <View style={styles.whiteBagIcon}>
            <View style={styles.whiteBagHandle} />
            <View style={styles.whiteBagBody} />
          </View>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  heroContainer: {
    height: 360,
    backgroundColor: '#EFF2EF',
    position: 'relative',
    justifyContent: 'space-between',
    paddingBottom: 42,
  },
  heroImageWrapper: {
    position: 'absolute',
    top: 56,
    left: 24,
    right: 24,
    bottom: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: '82%',
    height: '82%',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  cartCircleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  bagIconBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagHandle: {
    width: 8,
    height: 5,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: '#181818',
  },
  bagBody: {
    width: 15,
    height: 12,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: '#181818',
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '700',
  },
  heroBottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  thumbStrip: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderRadius: 10,
    padding: 4,
    gap: 6,
  },
  thumbBox: {
    width: 38,
    height: 38,
    borderRadius: 7,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'transparent',
    backgroundColor: '#FFFFFF',
    padding: 2,
  },
  thumbBoxActive: {
    borderColor: '#116B22',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  qtyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#116B22',
    borderRadius: 20,
    height: 36,
    paddingHorizontal: 12,
    gap: 14,
  },
  qtyControl: {
    paddingHorizontal: 4,
  },
  qtyControlText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  qtyValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    minWidth: 14,
    textAlign: 'center',
  },
  sheet: {
    marginTop: -24,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 22,
    paddingTop: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleCol: {
    flex: 1,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#181818',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13.5,
    color: '#7A7F7A',
  },
  favCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#E2E5E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 19,
    color: '#4A4E4A',
  },
  heartActive: {
    color: '#E53935',
  },
  deliveryRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  boltCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boltText: {
    fontSize: 10,
    color: '#FFFFFF',
  },
  deliveryText: {
    fontSize: 13,
    color: '#7A7F7A',
  },
  foodMetaRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  foodMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  foodFlame: {
    fontSize: 15,
  },
  clockCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockHandV: {
    width: 1.5,
    height: 5,
    backgroundColor: '#116B22',
    marginBottom: 1,
  },
  clockHandH: {
    position: 'absolute',
    right: 3,
    width: 4,
    height: 1.5,
    backgroundColor: '#116B22',
  },
  foodMetaText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#222222',
  },
  description: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 22,
    color: '#666B66',
  },
  readMore: {
    color: '#116B22',
    fontWeight: '600',
  },
  plantExtras: {
    marginTop: 22,
  },
  careRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 16,
    marginBottom: 22,
  },
  careItem: {
    alignItems: 'center',
    gap: 8,
  },
  careRing: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: '#E2E5E2',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  careRingArcTop: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: 29,
    borderWidth: 2.5,
    borderColor: 'transparent',
    borderTopColor: '#116B22',
    borderRightColor: '#116B22',
  },
  careRingArcFull: {
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    borderRadius: 29,
    borderWidth: 2.5,
    borderColor: '#116B22',
    borderTopColor: '#E2E5E2',
  },
  careSymbol: {
    fontSize: 18,
    color: '#116B22',
  },
  careLabel: {
    fontSize: 12.5,
    color: '#222222',
    fontWeight: '500',
  },
  sizeHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#181818',
    marginBottom: 12,
  },
  sizeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  sizePill: {
    width: 42,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E5E2',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizePillActive: {
    backgroundColor: '#116B22',
    borderColor: '#116B22',
  },
  sizeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#9BA09B',
  },
  sizeTextActive: {
    color: '#FFFFFF',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F0',
    backgroundColor: '#FFFFFF',
  },
  totalLabel: {
    fontSize: 12,
    color: '#7A7F7A',
  },
  totalPrice: {
    marginTop: 2,
    fontSize: 19,
    fontWeight: '700',
    color: '#181818',
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#116B22',
    height: 50,
    paddingHorizontal: 26,
    borderRadius: 25,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  whiteBagIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  whiteBagHandle: {
    width: 8,
    height: 5,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: '#FFFFFF',
  },
  whiteBagBody: {
    width: 15,
    height: 12,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  addToCartText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default ProductDetailsView;
