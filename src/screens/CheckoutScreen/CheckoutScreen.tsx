import React, { useMemo, useState } from 'react';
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
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BackButton from '../../components/BackButton';
import { useShop } from '../../context/ShopContext';
import { RootStackParamList } from '../../navigation/types';
import { CATALOG_PRODUCTS } from '../CatalogData/catalogData';
import {
  AddressBottomModal,
  OfferBottomModal,
  PaymentMethodBottomModal,
} from './CheckoutModals';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Checkout'>;
type CheckoutRouteProp = RouteProp<RootStackParamList, 'Checkout'>;

export function CheckoutScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CheckoutRouteProp>();
  const insets = useSafeAreaInsets();
  const {
    cart,
    addresses,
    selectedAddressId,
    selectAddress,
    addAddress,
    updateAddress,
    offers,
    selectedOfferId,
    selectOffer,
    paymentMethods,
    selectedPaymentId,
    selectPaymentMethod,
    addPaymentMethod,
    placeCheckoutOrder,
    showModal,
  } = useShop();

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  const itemIds = useMemo(
    () =>
      route.params?.itemIds ??
      CATALOG_PRODUCTS.filter(p => (cart[p.id] || 0) > 0).map(p => p.id),
    [route.params?.itemIds, cart],
  );

  const checkoutItems = useMemo(
    () => CATALOG_PRODUCTS.filter(p => itemIds.includes(p.id)),
    [itemIds],
  );

  const selectedAddress =
    addresses.find(a => a.id === selectedAddressId) ?? addresses[0];
  const selectedOffer = offers.find(o => o.id === selectedOfferId) ?? null;
  const selectedPayment =
    paymentMethods.find(m => m.id === selectedPaymentId) ?? paymentMethods[0];

  const subTotal = useMemo(
    () =>
      checkoutItems.reduce(
        (sum, item) => sum + item.numericPrice * (cart[item.id] || 1),
        0,
      ),
    [checkoutItems, cart],
  );

  const discountAmount = useMemo(() => {
    if (!selectedOffer) {
      return 0;
    }
    const raw = (subTotal * selectedOffer.discountPercent) / 100;
    return Math.min(raw, selectedOffer.maxDiscount);
  }, [subTotal, selectedOffer]);

  const deliveryFee = 0;
  const finalTotal = Math.max(0, subTotal - discountAmount + deliveryFee);

  const handlePayNow = () => {
    placeCheckoutOrder(
      itemIds,
      finalTotal,
      selectedAddress.addressLine,
      selectedPayment.displayName,
      subTotal,
      discountAmount,
    );
    navigation.replace('PaymentSuccess');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top + 10, 26) },
        ]}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Checkout</Text>
        <Pressable
          onPress={() =>
            showModal('Checkout Summary', `Total: QAR ${finalTotal.toFixed(2)}`)
          }
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="Checkout options">
          <View style={styles.dotGroup}>
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
          </View>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.cardLabelRow}>
            <Text style={styles.greenPin}>{'\u2665'}</Text>
            <Text style={styles.cardLabel}>Delivery Address</Text>
          </View>
          <Text style={styles.addrMeta}>
            {selectedAddress.label} | {selectedAddress.recipient} |{' '}
            {selectedAddress.phone}
          </Text>
          <Text style={styles.addrLine}>{selectedAddress.addressLine}</Text>

          <Pressable
            onPress={() => setAddressModalOpen(true)}
            style={styles.changeAddressBtn}
            accessibilityRole="button"
            accessibilityLabel="Change Delivery Address">
            <Text style={styles.changeAddressText}>
              Change Delivery Address
            </Text>
          </Pressable>
        </View>

        <Text style={styles.sectionHeading}>Items</Text>

        <View style={styles.itemsList}>
          {checkoutItems.map(item => (
            <View key={item.id} style={styles.itemRow}>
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
              <View style={styles.qtyBadge}>
                <Text style={styles.qtyBadgeText}>x{cart[item.id] || 1}</Text>
              </View>
              <Text style={styles.moreDots}>{'\u22EE'}</Text>
            </View>
          ))}
        </View>

        <Pressable
          onPress={() => setOfferModalOpen(true)}
          style={styles.selectorCard}
          accessibilityRole="button"
          accessibilityLabel="Use Offer">
          <View style={styles.selectorTop}>
            <View style={styles.cardLabelRow}>
              <View style={styles.ticketBadge}>
                <Text style={styles.ticketStar}>{'\u2605'}</Text>
              </View>
              <Text style={styles.selectorMuted}>Use Offer</Text>
            </View>
            <View style={styles.chevronDown} />
          </View>
          {selectedOffer ? (
            <View style={styles.selectorValues}>
              <Text style={styles.selectorGreenCode}>{selectedOffer.code}</Text>
              <Text style={styles.selectorGreenSub}>{selectedOffer.title}</Text>
            </View>
          ) : (
            <Text style={styles.selectorPlaceholder}>
              Tap to choose an offer voucher
            </Text>
          )}
        </Pressable>

        <Pressable
          onPress={() => setPaymentModalOpen(true)}
          style={styles.selectorCard}
          accessibilityRole="button"
          accessibilityLabel="Payment Method">
          <View style={styles.selectorTop}>
            <View style={styles.cardLabelRow}>
              <View style={styles.walletBadge}>
                <Text style={styles.walletText}>$</Text>
              </View>
              <Text style={styles.selectorMuted}>Payment Method</Text>
            </View>
            <View style={styles.chevronDown} />
          </View>
          <Text style={styles.selectorGreenValue}>
            {selectedPayment.displayName}
          </Text>
        </Pressable>

        <View style={styles.summaryBlock}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Sub-total</Text>
            <Text style={styles.summaryValue}>QAR {subTotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Discount Voucher</Text>
            <Text style={styles.summaryValue}>
              - QAR {discountAmount.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>
              QAR {deliveryFee.toFixed(2)}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalDividerRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>QAR {finalTotal.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom + 10, 18) },
        ]}>
        <Pressable
          onPress={handlePayNow}
          style={({ pressed }) => [
            styles.payButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Place Order">
          <Text style={styles.payButtonText}>
            Pay Now • QAR {finalTotal.toFixed(2)}
          </Text>
        </Pressable>
      </View>

      <AddressBottomModal
        visible={addressModalOpen}
        addresses={addresses}
        selectedAddressId={selectedAddressId}
        onClose={() => setAddressModalOpen(false)}
        onConfirm={id => {
          selectAddress(id);
          setAddressModalOpen(false);
        }}
        onAddAddress={addAddress}
        onUpdateAddress={updateAddress}
      />

      <OfferBottomModal
        visible={offerModalOpen}
        offers={offers}
        selectedOfferId={selectedOfferId}
        onClose={() => setOfferModalOpen(false)}
        onApply={offerId => {
          selectOffer(offerId);
          setOfferModalOpen(false);
        }}
      />

      <PaymentMethodBottomModal
        visible={paymentModalOpen}
        methods={paymentMethods}
        selectedPaymentId={selectedPaymentId}
        onClose={() => setPaymentModalOpen(false)}
        onConfirm={id => {
          selectPaymentMethod(id);
          setPaymentModalOpen(false);
        }}
        onAddMethod={addPaymentMethod}
      />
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
    paddingBottom: 12,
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
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 24,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEEEC',
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  cardLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  greenPin: {
    fontSize: 14,
    color: '#2E9E3B',
  },
  cardLabel: {
    fontSize: 13.5,
    color: '#4A4E4A',
    fontWeight: '500',
  },
  addrMeta: {
    marginTop: 10,
    fontSize: 13.5,
    fontWeight: '700',
    color: '#181818',
  },
  addrLine: {
    marginTop: 4,
    fontSize: 13,
    color: '#4A4E4A',
    lineHeight: 19,
  },
  changeAddressBtn: {
    marginTop: 12,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#D0D4D0',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  changeAddressText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#222222',
  },
  sectionHeading: {
    marginTop: 20,
    marginBottom: 12,
    fontSize: 16,
    fontWeight: '700',
    color: '#181818',
  },
  itemsList: {
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0F2F0',
    padding: 10,
    gap: 10,
    backgroundColor: '#FFFFFF',
  },
  itemThumb: {
    width: 48,
    height: 48,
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
    marginTop: 4,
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
  qtyBadge: {
    backgroundColor: '#F2F4F2',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  qtyBadgeText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#181818',
  },
  moreDots: {
    fontSize: 16,
    color: '#8B8F8B',
    paddingHorizontal: 4,
  },
  selectorCard: {
    marginTop: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEEEC',
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  selectorTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ticketBadge: {
    width: 22,
    height: 16,
    borderRadius: 4,
    backgroundColor: '#98D5A4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ticketStar: {
    fontSize: 9,
    color: '#116B22',
  },
  walletBadge: {
    width: 22,
    height: 16,
    borderRadius: 4,
    backgroundColor: '#98D5A4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#116B22',
  },
  selectorMuted: {
    fontSize: 13.5,
    color: '#7A7F7A',
  },
  chevronDown: {
    width: 8,
    height: 8,
    borderRightWidth: 1.6,
    borderBottomWidth: 1.6,
    borderColor: '#222222',
    transform: [{ rotate: '45deg' }],
    marginTop: -3,
  },
  selectorValues: {
    marginTop: 10,
  },
  selectorGreenCode: {
    fontSize: 14,
    fontWeight: '600',
    color: '#116B22',
  },
  selectorGreenSub: {
    marginTop: 3,
    fontSize: 13,
    color: '#116B22',
  },
  selectorGreenValue: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#116B22',
  },
  selectorPlaceholder: {
    marginTop: 10,
    fontSize: 13,
    color: '#8B8F8B',
  },
  summaryBlock: {
    marginTop: 18,
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#7A7F7A',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#181818',
  },
  totalDividerRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F0',
  },
  totalLabel: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#181818',
  },
  totalValue: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#116B22',
  },
  footer: {
    paddingHorizontal: 18,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F0',
    backgroundColor: '#FFFFFF',
  },
  payButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default CheckoutScreen;
