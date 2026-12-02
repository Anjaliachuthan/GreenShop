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
import { AddressBottomModal } from '../CheckoutScreen/CheckoutModals';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'OrderDetails'
>;
type OrderDetailsRouteProp = RouteProp<RootStackParamList, 'OrderDetails'>;

const STEP_IMAGES = [
  require('../../assets/echeveria.png'),
  require('../../assets/pineaaple.png'),
  require('../../assets/burger.png'),
];

export function OrderDetailsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<OrderDetailsRouteProp>();
  const insets = useSafeAreaInsets();

  const {
    orders,
    addresses,
    selectedAddressId,
    selectAddress,
    addAddress,
    updateAddress,
    updateOrderAddress,
    userName,
    showModal,
  } = useShop();

  const [addressModalOpen, setAddressModalOpen] = useState(false);

  const order = useMemo(
    () => orders.find(o => o.id === route.params?.orderId) ?? orders[0],
    [orders, route.params?.orderId],
  );

  const orderItems = useMemo(() => {
    if (!order?.items?.length) {
      return CATALOG_PRODUCTS.slice(0, 3).map(product => ({
        product,
        quantity: 1,
      }));
    }
    return order.items
      .map(line => {
        const product = CATALOG_PRODUCTS.find(p => p.id === line.productId);
        return product ? { product, quantity: line.quantity } : null;
      })
      .filter((entry): entry is { product: (typeof CATALOG_PRODUCTS)[0]; quantity: number } =>
        Boolean(entry),
      );
  }, [order]);

  const timelineSteps = [
    {
      id: 'step-1',
      time: '19 July 2025  |  14:26 WIB',
      label: 'Order has been received and processed',
      image: orderItems[0]?.product.image ?? STEP_IMAGES[0],
      active: true,
    },
    {
      id: 'step-2',
      time: '19 July 2025  |  03:20 WIB',
      label: 'Order is being packed',
      image: orderItems[1]?.product.image ?? STEP_IMAGES[1],
      active: false,
    },
    {
      id: 'step-3',
      time: '19 July 2025  |  05:30 WIB',
      label:
        order?.status === 'completed'
          ? 'Order delivered'
          : 'Out for delivery',
      image: orderItems[2]?.product.image ?? STEP_IMAGES[2],
      active: order?.status === 'completed',
    },
  ];

  const activeAddress =
    addresses.find(a => a.id === selectedAddressId) ?? addresses[0];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top + 10, 26) },
        ]}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Detail Order</Text>
        <Pressable
          onPress={() =>
            showModal(
              `Order #${order?.id}`,
              `Invoice: ${order?.invoice}\nTotal: ${order?.total}`,
            )
          }
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="Order options">
          <View style={styles.dotGroup}>
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
          </View>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom + 20, 28) },
        ]}>
        <View style={styles.mapCanvas}>
          <View style={styles.mapBlockA} />
          <View style={styles.mapBlockB} />
          <View style={styles.mapBlockC} />
          <View style={styles.mapRoundabout} />
          <View style={styles.routeSegmentTop} />
          <View style={styles.routeSegmentMid} />
          <View style={styles.routeSegmentLow} />
          <View style={styles.routeSegmentBottom} />

          <View style={styles.driverPin}>
            <View style={styles.pinAvatar}>
              <View style={styles.pinHead} />
              <View style={styles.pinShoulders} />
            </View>
            <Text style={styles.pinLabel}>Driver</Text>
          </View>

          <View style={styles.youPin}>
            <View style={styles.pinAvatar}>
              <View style={styles.pinHead} />
              <View style={styles.pinShoulders} />
            </View>
            <Text style={styles.pinLabel}>You</Text>
          </View>
        </View>

        <View style={styles.detailSheet}>
          <View style={styles.dragHandle} />

          <Text style={styles.sectionHeading}>Status</Text>

          <View style={styles.timeline}>
            {timelineSteps.map((step, idx) => (
              <View key={step.id} style={styles.timelineRow}>
                <View style={styles.timelineLeft}>
                  <View
                    style={[
                      styles.stepCircle,
                      step.active && styles.stepCircleActive,
                    ]}>
                    <Image
                      source={step.image}
                      style={styles.stepImage}
                      resizeMode="contain"
                    />
                  </View>
                  {idx < timelineSteps.length - 1 ? (
                    <View
                      style={[
                        styles.stepConnector,
                        step.active && styles.stepConnectorActive,
                      ]}
                    />
                  ) : null}
                </View>

                <View style={styles.stepTextCol}>
                  <Text style={styles.stepTime}>{step.time}</Text>
                  <Text style={styles.stepLabel}>{step.label}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          <View style={styles.metaGrid}>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Date</Text>
              <Text style={styles.metaValue}>
                {order?.date} | {order?.time}
              </Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Invoice</Text>
              <Text style={styles.metaValue}>{order?.invoice}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Payment Method</Text>
              <Text style={styles.metaValue}>{order?.paymentMethod}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.driverRow}>
            <View style={styles.driverBadge}>
              <View style={styles.driverIconHead} />
              <View style={styles.driverIconBody} />
            </View>
            <View>
              <Text style={styles.driverCaption}>Driver</Text>
              <Text style={styles.driverName}>
                {order?.driverName || 'Kareem Malik'}
              </Text>
            </View>
          </View>

          <View style={styles.addressCard}>
            <View style={styles.addrLabelRow}>
              <Text style={styles.greenPin}>{'\u2665'}</Text>
              <Text style={styles.addrLabel}>Delivery Address</Text>
            </View>
            <Text style={styles.addrMeta}>
              {activeAddress.label} | {userName} | {activeAddress.phone}
            </Text>
            <Text style={styles.addrLine}>
              {order?.address || activeAddress.addressLine}
            </Text>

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

          <View style={styles.divider} />

          <Text style={styles.sectionHeading}>Items</Text>

          <View style={styles.itemsList}>
            {orderItems.map(({ product, quantity }) => (
              <View key={product.id} style={styles.itemRow}>
                <Image
                  source={product.image}
                  style={styles.itemThumb}
                  resizeMode="contain"
                />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {product.name}
                  </Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.itemPrice}>{product.price}</Text>
                    {product.oldPrice ? (
                      <Text style={styles.itemOldPrice}>{product.oldPrice}</Text>
                    ) : null}
                  </View>
                </View>
                <View style={styles.qtyBadge}>
                  <Text style={styles.qtyBadgeText}>x{quantity}</Text>
                </View>
                <Text style={styles.moreDots}>{'\u22EE'}</Text>
              </View>
            ))}
          </View>

          <View style={styles.summaryBlock}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Sub-total</Text>
              <Text style={styles.summaryValue}>
                QAR {(order?.subTotal ?? 305.68).toFixed(2)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount Voucher</Text>
              <Text style={styles.summaryValue}>
                - QAR {(order?.discountAmount ?? 40).toFixed(2)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Fee</Text>
              <Text style={styles.summaryValue}>
                QAR {(order?.fee ?? 0).toFixed(2)}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalDividerRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{order?.total}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <AddressBottomModal
        visible={addressModalOpen}
        addresses={addresses}
        selectedAddressId={selectedAddressId}
        onClose={() => setAddressModalOpen(false)}
        onConfirm={id => {
          selectAddress(id);
          const chosen = addresses.find(a => a.id === id);
          if (chosen && order) {
            updateOrderAddress(order.id, chosen.addressLine);
          }
          setAddressModalOpen(false);
        }}
        onAddAddress={addAddress}
        onUpdateAddress={updateAddress}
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
    backgroundColor: '#FFFFFF',
    zIndex: 5,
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
    flexGrow: 1,
  },
  mapCanvas: {
    height: 260,
    backgroundColor: '#EDF0ED',
    position: 'relative',
    overflow: 'hidden',
  },
  mapBlockA: {
    position: 'absolute',
    top: 18,
    left: 20,
    width: 110,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#E2E6E2',
  },
  mapBlockB: {
    position: 'absolute',
    top: 30,
    right: 26,
    width: 120,
    height: 110,
    borderRadius: 14,
    backgroundColor: '#E5E9E5',
  },
  mapBlockC: {
    position: 'absolute',
    bottom: 24,
    left: 140,
    width: 130,
    height: 85,
    borderRadius: 12,
    backgroundColor: '#E2E6E2',
  },
  mapRoundabout: {
    position: 'absolute',
    top: 64,
    right: 68,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 8,
    borderColor: '#FFFFFF',
    backgroundColor: '#E5E9E5',
  },
  routeSegmentTop: {
    position: 'absolute',
    top: 56,
    left: 175,
    width: 96,
    height: 3,
    backgroundColor: '#1E8A33',
    transform: [{ rotate: '22deg' }],
  },
  routeSegmentMid: {
    position: 'absolute',
    top: 120,
    left: 190,
    width: 82,
    height: 3,
    backgroundColor: '#1E8A33',
    transform: [{ rotate: '-66deg' }],
  },
  routeSegmentLow: {
    position: 'absolute',
    top: 158,
    left: 118,
    width: 90,
    height: 3,
    backgroundColor: '#1E8A33',
    transform: [{ rotate: '55deg' }],
  },
  routeSegmentBottom: {
    position: 'absolute',
    bottom: 42,
    left: 74,
    width: 78,
    height: 3,
    backgroundColor: '#1E8A33',
  },
  driverPin: {
    position: 'absolute',
    top: 22,
    left: 145,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#116B22',
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 6,
  },
  youPin: {
    position: 'absolute',
    bottom: 34,
    left: 38,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#116B22',
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 6,
  },
  pinAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinHead: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#181818',
    marginBottom: 1,
  },
  pinShoulders: {
    width: 10,
    height: 4,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    backgroundColor: '#181818',
  },
  pinLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  detailSheet: {
    marginTop: -22,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#DCE0DC',
    alignSelf: 'center',
    marginBottom: 14,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#181818',
    marginBottom: 14,
  },
  timeline: {
    gap: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 14,
  },
  timelineLeft: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#D6DBD6',
    overflow: 'hidden',
    backgroundColor: '#F7F8F7',
    padding: 4,
  },
  stepCircleActive: {
    borderWidth: 2,
    borderColor: '#116B22',
  },
  stepImage: {
    width: '100%',
    height: '100%',
  },
  stepConnector: {
    width: 2,
    height: 18,
    backgroundColor: '#DCE0DC',
    marginVertical: 2,
  },
  stepConnectorActive: {
    backgroundColor: '#116B22',
  },
  stepTextCol: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 12,
  },
  stepTime: {
    fontSize: 12.5,
    color: '#7A7F7A',
  },
  stepLabel: {
    marginTop: 3,
    fontSize: 14,
    fontWeight: '700',
    color: '#181818',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F2F0',
    marginVertical: 18,
  },
  metaGrid: {
    gap: 12,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 13.5,
    color: '#7A7F7A',
  },
  metaValue: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#181818',
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  driverBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverIconHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.8,
    borderColor: '#FFFFFF',
    marginBottom: 2,
  },
  driverIconBody: {
    width: 16,
    height: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 1.8,
    borderBottomWidth: 0,
    borderColor: '#FFFFFF',
  },
  driverCaption: {
    fontSize: 12.5,
    color: '#7A7F7A',
  },
  driverName: {
    marginTop: 2,
    fontSize: 14.5,
    fontWeight: '700',
    color: '#181818',
  },
  addressCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEEEC',
    padding: 16,
  },
  addrLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  greenPin: {
    fontSize: 14,
    color: '#2E9E3B',
  },
  addrLabel: {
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
});

export default OrderDetailsScreen;
