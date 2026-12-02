import React, { useMemo, useState } from 'react';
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
import {
  CATALOG_PRODUCTS,
  VERTICAL_CONFIGS,
} from '../CatalogData/catalogData';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'VerticalHome'
>;
type VerticalRouteProp = RouteProp<RootStackParamList, 'VerticalHome'>;

export function VerticalHomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<VerticalRouteProp>();
  const insets = useSafeAreaInsets();
  const { userName, showModal } = useShop();

  const verticalKey = route.params?.vertical ?? 'garden';
  const config = VERTICAL_CONFIGS[verticalKey];

  const [searchQuery, setSearchQuery] = useState('');

  const verticalProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter(item => {
      if (item.vertical !== verticalKey) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query)
      );
    });
  }, [verticalKey, searchQuery]);

  const openCategoryProducts = (subCategoryId?: string, title?: string) => {
    navigation.navigate('CategoryProducts', {
      vertical: verticalKey,
      subCategoryId,
      title: title ?? config.defaultListingTitle,
    });
  };

  const handleSelectTab = (tab: BottomTabKey) => {
    navigation.navigate('Dashboard', { initialTab: tab });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollBody}>
        <View style={styles.heroContainer}>
          <Image
            source={config.heroImage}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View
            style={[
              styles.heroOverlay,
              { backgroundColor: config.heroOverlayColor },
            ]}
          />

          <View
            style={[
              styles.heroInner,
              { paddingTop: Math.max(insets.top + 10, 26) },
            ]}>
            <View style={styles.topHeader}>
              <View style={styles.leftHeader}>
                <Pressable
                  onPress={() => navigation.goBack()}
                  style={styles.heroBackButton}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Back to Home">
                  <View style={styles.heroBackChevron} />
                </Pressable>
                <View>
                  <Text style={styles.greetingText}>Hi, {userName}</Text>
                  <Pressable
                    onPress={() =>
                      showModal('Delivery Location', 'Doha, Qatar')
                    }
                    style={styles.locationRow}>
                    <Text style={styles.locationPin}>{'\u2665'} </Text>
                    <Text style={styles.locationText}>Doha, Qatar</Text>
                    <Text style={styles.locationCaret}> {'\u2304'}</Text>
                  </Pressable>
                </View>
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
                  onPress={() => handleSelectTab('Profile')}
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
                  {config.heroPrefix}
                  {'\n'}
                  <Text style={styles.heroTitleItalic}>
                    {config.heroItalic}
                  </Text>
                </Text>
                <Pressable
                  onPress={() =>
                    openCategoryProducts(
                      config.subCategories[0]?.id,
                      config.defaultListingTitle,
                    )
                  }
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
              placeholder={config.searchPlaceholder}
              placeholderTextColor="#8B8F8B"
              style={styles.searchInput}
            />
          </View>
          <Pressable
            onPress={() =>
              openCategoryProducts(
                config.subCategories[0]?.id,
                config.defaultListingTitle,
              )
            }
            style={styles.filterButton}
            accessibilityRole="button"
            accessibilityLabel="Filter products">
            <View style={styles.sliderLines}>
              <View style={styles.sliderBar} />
              <View style={styles.sliderBar} />
              <View style={styles.sliderBar} />
            </View>
          </Pressable>
        </View>

        <View style={styles.subCatRow}>
          {config.subCategories.map(sub => (
            <Pressable
              key={sub.id}
              onPress={() => openCategoryProducts(sub.id, sub.screenTitle)}
              style={[
                styles.subCatTile,
                { backgroundColor: sub.backgroundColor },
              ]}
              accessibilityRole="button"
              accessibilityLabel={sub.label}>
              <View style={styles.subCatThumbBox}>
                <Image
                  source={sub.image}
                  style={styles.subCatThumb}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.subCatLabel} numberOfLines={1}>
                {sub.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitleStandalone}>
            {config.signatureTitle}
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.signatureRow}>
            {config.signatureCards.map(card => (
              <Pressable
                key={card.id}
                onPress={() =>
                  openCategoryProducts(undefined, config.defaultListingTitle)
                }
                style={styles.signatureCard}>
                <Image
                  source={card.image}
                  style={styles.signatureImage}
                  resizeMode="cover"
                />
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{config.trendyTitle}</Text>
            <Pressable
              onPress={() =>
                openCategoryProducts(undefined, config.defaultListingTitle)
              }
              accessibilityRole="button"
              accessibilityLabel="See more trendy">
              <Text style={styles.seeMoreText}>See more</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productRow}>
            {verticalProducts.map(item => (
              <ProductCard key={item.id} item={item} variant="carousel" />
            ))}
          </ScrollView>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.splitPromoRow}>
          {[0, 1].map(idx => (
            <Pressable
              key={`split-promo-${idx}`}
              onPress={() =>
                openCategoryProducts(undefined, config.defaultListingTitle)
              }
              style={styles.splitPromoCard}>
              <View style={styles.splitPromoLeft}>
                <Text style={styles.splitPromoText}>
                  {config.promoBannerText}
                </Text>
              </View>
              <Image
                source={config.promoBannerImage}
                style={styles.splitPromoRight}
                resizeMode="cover"
              />
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended For You</Text>
            <Pressable
              onPress={() =>
                openCategoryProducts(undefined, config.defaultListingTitle)
              }
              accessibilityRole="button"
              accessibilityLabel="See more recommended">
              <Text style={styles.seeMoreText}>See more</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productRow}>
            {verticalProducts.map(item => (
              <ProductCard
                key={`rec-${item.id}`}
                item={item}
                variant="carousel"
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <BottomTabBar activeTab="Home" onSelectTab={handleSelectTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollBody: {
    paddingBottom: 24,
  },
  heroContainer: {
    height: 300,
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
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroInner: {
    flex: 1,
    paddingHorizontal: 18,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heroBackButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBackChevron: {
    width: 9,
    height: 9,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
    marginLeft: 3,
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
    marginTop: -23,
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
  filterButton: {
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
  subCatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 18,
    gap: 10,
  },
  subCatTile: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 92,
  },
  subCatThumbBox: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subCatThumb: {
    width: 46,
    height: 46,
  },
  subCatLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '500',
    color: '#181818',
  },
  sectionBlock: {
    marginTop: 22,
  },
  sectionTitleStandalone: {
    paddingHorizontal: 18,
    fontSize: 17,
    fontWeight: '700',
    color: '#181818',
    marginBottom: 12,
  },
  signatureRow: {
    paddingHorizontal: 18,
    gap: 12,
  },
  signatureCard: {
    width: 284,
    height: 184,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#EAF0EA',
  },
  signatureImage: {
    width: '100%',
    height: '100%',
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
  splitPromoRow: {
    paddingHorizontal: 18,
    paddingTop: 20,
    gap: 12,
  },
  splitPromoCard: {
    width: 274,
    height: 126,
    borderRadius: 14,
    overflow: 'hidden',
    flexDirection: 'row',
    backgroundColor: '#116B22',
  },
  splitPromoLeft: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
    backgroundColor: '#116B22',
  },
  splitPromoText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '700',
  },
  splitPromoRight: {
    width: '48%',
    height: '100%',
  },
});

export default VerticalHomeScreen;
