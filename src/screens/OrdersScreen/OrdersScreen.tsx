import React, { useContext, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContext } from '@react-navigation/native';
import BackButton from '../../components/BackButton';
import BottomTabBar, { BottomTabKey } from '../../components/BottomTabBar';
import { OrderRecord, OrderStatus, useShop } from '../../context/ShopContext';

type OrdersScreenProps = {
  onBack?: () => void;
  onSelectTab?: (tab: BottomTabKey) => void;
  onSelectOrder?: (orderId: string) => void;
  hideBottomBar?: boolean;
};

export function OrdersScreen({
  onBack,
  onSelectTab,
  onSelectOrder,
  hideBottomBar = false,
}: OrdersScreenProps) {
  const navigation = useContext(NavigationContext);
  const insets = useSafeAreaInsets();
  const { orders, showModal } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orders.filter(order => {
      if (statusFilter !== 'all' && order.status !== statusFilter) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        order.id.toLowerCase().includes(query) ||
        order.summary.toLowerCase().includes(query) ||
        order.total.toLowerCase().includes(query)
      );
    });
  }, [orders, statusFilter, searchQuery]);

  const handleDetailPress = (order: OrderRecord) => {
    if (onSelectOrder) {
      onSelectOrder(order.id);
      return;
    }
    if (navigation) {
      navigation.navigate('OrderDetails', { orderId: order.id });
    }
  };

  const cycleFilter = () => {
    setStatusFilter(prev =>
      prev === 'all'
        ? 'delivering'
        : prev === 'delivering'
          ? 'completed'
          : 'all',
    );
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
        <Text style={styles.headerTitle}>Orders</Text>
        <Pressable
          onPress={() =>
            showModal('Orders', `Showing ${filteredOrders.length} order(s).`)
          }
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="Orders options">
          <View style={styles.dotGroup}>
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
          </View>
        </Pressable>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <View style={styles.searchIconCircle} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search all orders"
            placeholderTextColor="#8B8F8B"
            style={styles.searchInput}
          />
        </View>
        <Pressable
          onPress={cycleFilter}
          style={styles.filterButton}
          accessibilityRole="button"
          accessibilityLabel="Filter orders">
          <View style={styles.sliderLines}>
            <View style={styles.sliderBar} />
            <View style={styles.sliderBar} />
            <View style={styles.sliderBar} />
          </View>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}>
        <Text style={styles.sectionHeading}>Today</Text>

        {filteredOrders.length === 0 ? (
          <Text style={styles.emptyText}>No matching orders found.</Text>
        ) : (
          filteredOrders.map(order => {
            const isDelivering = order.status === 'delivering';
            return (
              <Pressable
                key={order.id}
                onPress={() => handleDetailPress(order)}
                style={styles.orderCard}
                accessibilityRole="button"
                accessibilityLabel={`Open order ${order.id}`}>
                <View
                  style={[
                    styles.statusPill,
                    isDelivering
                      ? styles.statusDelivering
                      : styles.statusCompleted,
                  ]}>
                  <Text style={styles.statusText}>
                    {isDelivering ? 'Order is being delivered' : 'Completed'}
                  </Text>
                </View>

                <Text style={styles.itemCount}>
                  {order.itemCount}x product
                </Text>
                <Text style={styles.orderTotal}>{order.total}</Text>

                <View style={styles.cardDivider} />

                <View style={styles.cardFooter}>
                  <Text style={styles.orderMeta}>
                    Order: {order.date} | {order.time}
                  </Text>
                  <Pressable
                    onPress={() => handleDetailPress(order)}
                    hitSlop={8}
                    accessibilityRole="button"
                    accessibilityLabel={`View details for ${order.id}`}>
                    <Text style={styles.detailLink}>Detail {'\u203A'}</Text>
                  </Pressable>
                </View>
              </Pressable>
            );
          })
        )}
      </ScrollView>

      {!hideBottomBar && onSelectTab ? (
        <BottomTabBar activeTab="Orders" onSelectTab={onSelectTab} />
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: 4,
    gap: 10,
  },
  searchBox: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEEEC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  searchIconCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.6,
    borderColor: '#8B8F8B',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#181818',
    paddingVertical: 0,
  },
  filterButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEEEC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderLines: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  sliderBar: {
    width: 2,
    height: 16,
    borderRadius: 1,
    backgroundColor: '#116B22',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 24,
    gap: 14,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#181818',
  },
  orderCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEEEC',
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  statusPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 12,
  },
  statusDelivering: {
    backgroundColor: '#F57C00',
  },
  statusCompleted: {
    backgroundColor: '#2E9E3B',
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  itemCount: {
    fontSize: 14,
    color: '#2A2E2A',
    fontWeight: '500',
  },
  orderTotal: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '700',
    color: '#181818',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F0F2F0',
    marginVertical: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderMeta: {
    fontSize: 12.5,
    color: '#4A4E4A',
  },
  detailLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#116B22',
  },
  emptyText: {
    fontSize: 14,
    color: '#666B66',
    marginTop: 12,
  },
});

export default OrdersScreen;
