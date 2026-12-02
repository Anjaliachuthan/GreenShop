import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BottomTabBar, { BottomTabKey } from '../../components/BottomTabBar';
import ProductCard from '../../components/ProductCard';
import { useShop } from '../../context/ShopContext';
import { RootStackParamList } from '../../navigation/types';
import CartScreen from '../CartScreen/CartScreen';
import { CATALOG_PRODUCTS, VerticalKey } from '../CatalogData/catalogData';
import FavoriteScreen from '../FavoriteScreen/FavoriteScreen';
import OrdersScreen from '../OrdersScreen/OrdersScreen';
import ProfileScreen from '../ProfileScreen/ProfileScreen';
import { CATEGORIES, PROMO_CARDS } from './dashboardData';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Dashboard'
>;
type DashboardRouteProp = RouteProp<RootStackParamList, 'Dashboard'>;

const HERO_IMAGE = require('../../assets/onboard1.png');

export function DashboardScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<DashboardRouteProp>();
  const insets = useSafeAreaInsets();
  const { userName: ctxName, showModal } = useShop();

  const userName = route.params?.userName || ctxName;

  const [activeTab, setActiveTab] = useState<BottomTabKey>(
    route.params?.initialTab ?? 'Home',
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (route.params?.initialTab) {
      setActiveTab(route.params.initialTab);
    }
  }, [route.params?.initialTab]);

  const openVerticalStore = (vertical: VerticalKey) => {
    navigation.navigate('VerticalHome', { vertical });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter(item => {
      if (!query) {
        return true;
      }
      return (
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  const plantProducts = filteredProducts.filter(p => p.section === 'plants');
  const groceryProducts = filteredProducts.filter(
    p => p.section === 'groceries',
  );

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const renderHomeContent = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollBody}>
      <View style={styles.heroContainer}>
        <Image
          source={HERO_IMAGE}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay} />

        <View
          style={[
            styles.heroInner,
            { paddingTop: Math.max(insets.top + 10, 26) },
          ]}>
          <View style={styles.topHeader}>
            <View>
              <Text style={styles.greetingText}>Hi, {userName}</Text>
              <Pressable
                onPress={() => showModal('Delivery Location', 'Doha, Qatar')}
                style={styles.locationRow}>
                <Text style={styles.locationPin}>{'\u2665'} </Text>
                <Text style={styles.locationText}>Doha, Qatar</Text>
                <Text style={styles.locationCaret}> {'\u2304'}</Text>
              </Pressable>
            </View>

            <View style={styles.headerActions}>
              <Pressable
                onPress={() =>
                  showModal('Notifications', 'You have 1 new offer!')
                }
                style={styles.bellButton}
                accessibilityRole="button"
                accessibilityLabel="Notifications">
                <Text style={styles.bellSymbol}>{'\uD83D\uDD14'}</Text>
                <View style={styles.unreadDot} />
              </Pressable>

              <Pressable
                onPress={() => setActiveTab('Profile')}
                style={styles.avatarButton}
                accessibilityRole="button"
                accessibilityLabel="Open profile">
                <Text style={styles.avatarInitials}>
                  {userName
                    .split(' ')
                    .map(p => p[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </Text>
                <View style={styles.onlineDot} />
              </Pressable>
            </View>
          </View>

          <View style={styles.heroCopyRow}>
            <View style={styles.heroTextCol}>
              <Text style={styles.heroTitle}>
                Grab Our{'\n'}Exclusive Plants{'\n'}
                <Text style={styles.heroTitleItalic}>Discounts Now!</Text>
              </Text>
              <Pressable
                onPress={() => openVerticalStore('garden')}
                style={styles.orderNowButton}
                accessibilityRole="button"
                accessibilityLabel="Order Now">
                <Text style={styles.orderNowText}>Order Now</Text>
              </Pressable>
            </View>

            <View style={styles.heroDots}>
              <View style={[styles.heroDot, styles.heroDotActive]} />
              <View style={styles.heroDot} />
              <View style={styles.heroDot} />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <View style={styles.searchIconCircle} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search for 'Food'"
            placeholderTextColor="#8B8F8B"
            style={styles.searchInput}
          />
        </View>
        <Pressable
          onPress={() =>
            showModal('Voice Search', 'Listening for your search...')
          }
          style={styles.micButton}
          accessibilityRole="button"
          accessibilityLabel="Voice search">
          <View style={styles.micHead} />
          <View style={styles.micStand} />
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.promoList}>
        {PROMO_CARDS.map(promo => (
          <Pressable
            key={promo.id}
            onPress={() => openVerticalStore(promo.vertical)}
            style={styles.promoCard}>
            <Image
              source={promo.image}
              style={styles.promoImage}
              resizeMode="cover"
            />
            {promo.title ? (
              <>
                <View style={styles.promoScrim} />
                <Text style={styles.promoText}>{promo.title}</Text>
              </>
            ) : null}
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.categoryGrid}>
        {CATEGORIES.map(category => (
          <Pressable
            key={category.id}
            onPress={() => openVerticalStore(category.id)}
            style={[
              styles.categoryCard,
              { backgroundColor: category.backgroundColor },
            ]}
            accessibilityRole="button"
            accessibilityLabel={category.title.replace('\n', ' ')}>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <Image
              source={category.image}
              style={styles.categoryImage}
              resizeMode="contain"
            />
          </Pressable>
        ))}
      </View>

      {plantProducts.length > 0 ? (
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended For You</Text>
            <Pressable onPress={() => openVerticalStore('garden')}>
              <Text style={styles.seeMoreText}>See more</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productRow}>
            {plantProducts.map(item => (
              <ProductCard key={item.id} item={item} variant="carousel" />
            ))}
          </ScrollView>
        </View>
      ) : null}

      {groceryProducts.length > 0 ? (
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended For You</Text>
            <Pressable onPress={() => openVerticalStore('grocery')}>
              <Text style={styles.seeMoreText}>See more</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productRow}>
            {groceryProducts.map(item => (
              <ProductCard key={item.id} item={item} variant="carousel" />
            ))}
          </ScrollView>
        </View>
      ) : null}
    </ScrollView>
  );

  const renderTabBody = () => {
    if (activeTab === 'Home') {
      return renderHomeContent();
    }
    if (activeTab === 'Favorite') {
      return (
        <FavoriteScreen
          onBack={() => setActiveTab('Home')}
          hideBottomBar
        />
      );
    }
    if (activeTab === 'My Cart') {
      return (
        <CartScreen
          onBack={() => setActiveTab('Home')}
          onCheckout={selectedIds =>
            navigation.navigate('Checkout', { itemIds: selectedIds })
          }
          hideBottomBar
        />
      );
    }
    if (activeTab === 'Orders') {
      return (
        <OrdersScreen
          onBack={() => setActiveTab('Home')}
          onSelectOrder={orderId =>
            navigation.navigate('OrderDetails', { orderId })
          }
          hideBottomBar
        />
      );
    }
    return (
      <ProfileScreen
        onBack={() => setActiveTab('Home')}
        onEditProfile={() => navigation.navigate('EditProfile')}
        onComingSoon={title => navigation.navigate('ComingSoon', { title })}
        onConfirmLogout={handleLogout}
        hideBottomBar
      />
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={activeTab === 'Home' ? 'light-content' : 'dark-content'}
      />
      <View style={styles.mainContent}>{renderTabBody()}</View>
      <BottomTabBar activeTab={activeTab} onSelectTab={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainContent: {
    flex: 1,
  },
  scrollBody: {
    paddingBottom: 24,
  },
  heroContainer: {
    height: 310,
    backgroundColor: '#253D19',
    position: 'relative',
    overflow: 'hidden',
  },
  heroImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.72,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(24, 48, 16, 0.45)',
  },
  heroInner: {
    flex: 1,
    paddingHorizontal: 18,
    justifyContent: 'space-between',
    paddingBottom: 42,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greetingText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '500',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationPin: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  locationCaret: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: -4,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bellButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellSymbol: {
    fontSize: 15,
  },
  unreadDot: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#E53935',
  },
  avatarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DDE7DC',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 14,
    fontWeight: '700',
    color: '#116B22',
  },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#36B34A',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  heroCopyRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  heroTextCol: {
    flex: 1,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 31,
    fontWeight: '700',
  },
  heroTitleItalic: {
    fontStyle: 'italic',
  },
  orderNowButton: {
    marginTop: 14,
    alignSelf: 'flex-start',
    backgroundColor: '#116B22',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  orderNowText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  heroDots: {
    gap: 6,
    alignItems: 'center',
    paddingBottom: 14,
  },
  heroDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  heroDotActive: {
    backgroundColor: '#36B34A',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: -24,
    gap: 10,
  },
  searchBox: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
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
  micButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  micHead: {
    width: 7,
    height: 11,
    borderRadius: 3.5,
    backgroundColor: '#116B22',
  },
  micStand: {
    width: 11,
    height: 5,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    borderWidth: 1.5,
    borderTopWidth: 0,
    borderColor: '#116B22',
    marginTop: -2,
  },
  promoList: {
    paddingHorizontal: 18,
    paddingTop: 18,
    gap: 12,
  },
  promoCard: {
    width: 286,
    height: 148,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 16,
    backgroundColor: '#2E3A2F',
  },
  promoImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  promoScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.34)',
  },
  promoText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '700',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 18,
    paddingTop: 18,
    justifyContent: 'space-between',
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    height: 142,
    borderRadius: 16,
    padding: 14,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  categoryTitle: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '700',
    color: '#181818',
    zIndex: 2,
  },
  categoryImage: {
    position: 'absolute',
    right: 4,
    bottom: 0,
    width: 102,
    height: 102,
  },
  sectionBlock: {
    marginTop: 22,
  },
  sectionHeader: {
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#181818',
  },
  seeMoreText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#116B22',
    textDecorationLine: 'underline',
  },
  productRow: {
    paddingHorizontal: 18,
    gap: 12,
  },
});

export default DashboardScreen;
