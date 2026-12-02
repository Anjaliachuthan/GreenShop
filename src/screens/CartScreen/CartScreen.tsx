import React, { useMemo } from 'react';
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
import BackButton from '../../components/BackButton';
import BottomTabBar, { BottomTabKey } from '../../components/BottomTabBar';
import { useShop } from '../../context/ShopContext';
import { CATALOG_PRODUCTS } from '../CatalogData/catalogData';

type CartScreenProps = {
  onBack?: () => void;
  onSelectTab?: (tab: BottomTabKey) => void;
  onCheckout: (selectedIds: string[]) => void;
  hideBottomBar?: boolean;
};

export function CartScreen({
  onBack,
  onSelectTab,
  onCheckout,
  hideBottomBar = false,
}: CartScreenProps) {
  const insets = useSafeAreaInsets();
  const {
    cart,
    selectedCartIds,
    toggleCartSelect,
    updateCartQty,
    showModal,
  } = useShop();

  const cartItems = useMemo(
    () => CATALOG_PRODUCTS.filter(item => (cart[item.id] || 0) > 0),
    [cart],
  );

  const selectedIds = useMemo(
    () => cartItems.filter(item => selectedCartIds[item.id]).map(i => i.id),
    [cartItems, selectedCartIds],
  );

  const totalPrice = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        if (!selectedCartIds[item.id]) {
          return sum;
        }
        return sum + item.numericPrice * (cart[item.id] || 0);
      }, 0),
    [cartItems, cart, selectedCartIds],
  );

  const handleCheckoutPress = () => {
    if (selectedIds.length === 0) {
      showModal(
        'No Items Selected',
        'Please select at least one item to checkout.',
      );
      return;
    }
    onCheckout(selectedIds);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top + 10, 26) },
        ]}>
        <BackButton onPress={() => onBack?.()} />
        <Text style={styles.headerTitle}>Cart</Text>
        <Pressable
          onPress={() =>
            showModal(
              'Cart',
              `${cartItems.length} product(s) in your cart. Check items to include in checkout.`,
            )
          }
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="Cart options">
          <View style={styles.dotGroup}>
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
          </View>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}>
        {cartItems.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySubtitle}>
              Browse Green Shop products and tap Add to Cart to see them here.
            </Text>
          </View>
        ) : (
          cartItems.map(item => {
            const qty = cart[item.id] || 0;
            const isChecked = Boolean(selectedCartIds[item.id]);
            const canDecrement = qty > 1;
            return (
              <View key={item.id} style={styles.rowWrapper}>
                <Pressable
                  onPress={() => toggleCartSelect(item.id)}
                  style={[styles.checkbox, isChecked && styles.checkboxChecked]}
                  hitSlop={8}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isChecked }}
                  accessibilityLabel={`Select ${item.name}`}>
                  {isChecked ? <View style={styles.checkmark} /> : null}
                </Pressable>

                <View style={styles.itemCard}>
                  <Image
                    source={item.image}
                    style={styles.itemThumb}
                    resizeMode="contain"
                  />

                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <View style={styles.priceRow}>
                      <Text style={styles.itemPrice}>{item.price}</Text>
                      {item.oldPrice ? (
                        <Text style={styles.itemOldPrice}>{item.oldPrice}</Text>
                      ) : null}
                    </View>
                  </View>

                  <View style={styles.stepper}>
                    <Pressable
                      onPress={() => updateCartQty(item.id, -1)}
                      style={[
                        styles.stepCircle,
                        canDecrement
                          ? styles.stepMinusActive
                          : styles.stepMinusMuted,
                      ]}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={`Decrease ${item.name} quantity`}>
                      <Text style={styles.stepSymbol}>-</Text>
                    </Pressable>

                    <Text style={styles.qtyText}>{qty}</Text>

                    <Pressable
                      onPress={() => updateCartQty(item.id, 1)}
                      style={[styles.stepCircle, styles.stepPlus]}
                      hitSlop={6}
                      accessibilityRole="button"
                      accessibilityLabel={`Increase ${item.name} quantity`}>
                      <Text style={styles.stepSymbol}>+</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      <View style={styles.checkoutBar}>
        <View>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalValue}>QAR {totalPrice.toFixed(2)}</Text>
        </View>

        <Pressable
          onPress={handleCheckoutPress}
          style={({ pressed }) => [
            styles.checkoutButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Checkout">
          <Text style={styles.checkoutText}>Checkout</Text>
        </Pressable>
      </View>

      {!hideBottomBar && onSelectTab ? (
        <BottomTabBar activeTab="My Cart" onSelectTab={onSelectTab} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#181818',
  },
  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F2F0',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  dotGroup: {
    flexDirection: 'row',
    gap: 3,
  },
  menuDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#181818',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 24,
    gap: 12,
    flexGrow: 1,
  },
  rowWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#D0D5D0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#116B22',
    borderColor: '#116B22',
  },
  checkmark: {
    width: 9,
    height: 5,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#FFFFFF',
    transform: [{ rotate: '-45deg' }],
    marginTop: -2,
  },
  itemCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0F2F0',
    padding: 10,
    gap: 10,
  },
  itemThumb: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#F7F8F7',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#181818',
  },
  priceRow: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  itemPrice: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#181818',
  },
  itemOldPrice: {
    fontSize: 11,
    color: '#D87A7A',
    textDecorationLine: 'line-through',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F6F5',
    borderRadius: 16,
    padding: 3,
    gap: 8,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepMinusMuted: {
    backgroundColor: '#C8CCC8',
  },
  stepMinusActive: {
    backgroundColor: '#181818',
  },
  stepPlus: {
    backgroundColor: '#116B22',
  },
  stepSymbol: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 16,
  },
  qtyText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#181818',
    minWidth: 14,
    textAlign: 'center',
  },
  checkoutBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F0',
    backgroundColor: '#FFFFFF',
  },
  totalLabel: {
    fontSize: 12,
    color: '#7A7F7A',
  },
  totalValue: {
    marginTop: 2,
    fontSize: 19,
    fontWeight: '700',
    color: '#181818',
  },
  checkoutButton: {
    backgroundColor: '#116B22',
    height: 48,
    paddingHorizontal: 38,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  emptyBox: {
    marginTop: 60,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#181818',
  },
  emptySubtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: '#666B66',
    textAlign: 'center',
  },
});

export default CartScreen;
