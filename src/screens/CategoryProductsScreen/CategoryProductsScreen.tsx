import React, { useMemo, useState } from 'react';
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
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BackButton from '../../components/BackButton';
import BottomTabBar, { BottomTabKey } from '../../components/BottomTabBar';
import ProductCard from '../../components/ProductCard';
import { useShop } from '../../context/ShopContext';
import { RootStackParamList } from '../../navigation/types';
import {
  CATALOG_PRODUCTS,
  ProductTag,
  VERTICAL_CONFIGS,
} from '../CatalogData/catalogData';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CategoryProducts'
>;
type CategoryRouteProp = RouteProp<RootStackParamList, 'CategoryProducts'>;

const FILTER_TABS: ProductTag[] = ['Recommended', 'Popular', 'Trending'];

export function CategoryProductsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CategoryRouteProp>();
  const insets = useSafeAreaInsets();
  const { showModal } = useShop();

  const verticalKey = route.params?.vertical ?? 'garden';
  const subCategoryId = route.params?.subCategoryId;
  const config = VERTICAL_CONFIGS[verticalKey];
  const headerTitle = route.params?.title || config.defaultListingTitle;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ProductTag>('Recommended');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  const products = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const verticalItems = CATALOG_PRODUCTS.filter(
      item => item.vertical === verticalKey,
    );

    const sorted = [...verticalItems].sort((a, b) => {
      const aMatch = subCategoryId && a.subCategoryId === subCategoryId ? 0 : 1;
      const bMatch = subCategoryId && b.subCategoryId === subCategoryId ? 0 : 1;
      return aMatch - bMatch;
    });

    return sorted.filter(item => {
      const matchesTag = item.tags.includes(activeFilter);
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query);
      return matchesTag && matchesQuery;
    });
  }, [verticalKey, subCategoryId, activeFilter, searchQuery]);

  const handleSelectTab = (tab: BottomTabKey) => {
    navigation.navigate('Dashboard', { initialTab: tab });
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

        <Text style={styles.headerTitle} numberOfLines={1}>
          {headerTitle}
        </Text>

        <Pressable
          onPress={() =>
            showModal(
              headerTitle,
              `Browsing ${config.storeName}. Tap any item to view details or add to My Cart.`,
            )
          }
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="More options">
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
            placeholder={config.searchPlaceholder}
            placeholderTextColor="#8B8F8B"
            style={styles.searchInput}
          />
        </View>

        <Pressable
          onPress={() =>
            setActiveFilter(prev =>
              prev === 'Recommended'
                ? 'Popular'
                : prev === 'Popular'
                  ? 'Trending'
                  : 'Recommended',
            )
          }
          style={styles.filterButton}
          accessibilityRole="button"
          accessibilityLabel="Cycle filter">
          <View style={styles.sliderLines}>
            <View style={styles.sliderBar} />
            <View style={styles.sliderBar} />
            <View style={styles.sliderBar} />
          </View>
        </Pressable>
      </View>

      <View style={styles.controlsRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
          {FILTER_TABS.map(tab => {
            const isSelected = activeFilter === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveFilter(tab)}
                style={[styles.chip, isSelected && styles.chipActive]}
                accessibilityRole="button"
                accessibilityLabel={tab}>
                <Text
                  style={[
                    styles.chipText,
                    isSelected && styles.chipTextActive,
                  ]}>
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.viewToggleRow}>
          <Pressable
            onPress={() => setLayoutMode('grid')}
            style={styles.viewIconButton}
            accessibilityRole="button"
            accessibilityLabel="Grid view">
            <View style={styles.gridIcon}>
              {[0, 1, 2, 3].map(cell => (
                <View
                  key={`grid-cell-${cell}`}
                  style={[
                    styles.gridCell,
                    layoutMode === 'grid' && styles.viewControlActive,
                  ]}
                />
              ))}
            </View>
          </Pressable>

          <Pressable
            onPress={() => setLayoutMode('list')}
            style={styles.viewIconButton}
            accessibilityRole="button"
            accessibilityLabel="List view">
            <View style={styles.listIcon}>
              <View
                style={[
                  styles.listBar,
                  layoutMode === 'list' && styles.viewControlActive,
                ]}
              />
              <View
                style={[
                  styles.listBar,
                  layoutMode === 'list' && styles.viewControlActive,
                ]}
              />
            </View>
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.productsScroll}>
        {products.length === 0 ? (
          <Text style={styles.emptyText}>
            No items match your search in {headerTitle}.
          </Text>
        ) : layoutMode === 'grid' ? (
          <View style={styles.gridWrap}>
            {products.map(item => (
              <ProductCard key={item.id} item={item} variant="grid" />
            ))}
          </View>
        ) : (
          <View style={styles.listStack}>
            {products.map(item => (
              <ProductCard key={item.id} item={item} variant="list" />
            ))}
          </View>
        )}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 12,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#181818',
    marginHorizontal: 12,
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
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    paddingRight: 18,
    marginTop: 14,
    marginBottom: 12,
    gap: 10,
  },
  chipsRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E5E2',
    backgroundColor: '#FFFFFF',
  },
  chipActive: {
    backgroundColor: '#116B22',
    borderColor: '#116B22',
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#4A4E4A',
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  viewToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  viewIconButton: {
    padding: 4,
  },
  gridIcon: {
    width: 16,
    height: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignContent: 'space-between',
  },
  gridCell: {
    width: 7,
    height: 7,
    borderRadius: 1.5,
    backgroundColor: '#C4C8C4',
  },
  listIcon: {
    width: 16,
    height: 16,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  listBar: {
    width: 16,
    height: 5,
    borderRadius: 1.5,
    backgroundColor: '#C4C8C4',
  },
  viewControlActive: {
    backgroundColor: '#116B22',
  },
  productsScroll: {
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  listStack: {
    gap: 12,
  },
  emptyText: {
    marginTop: 24,
    fontSize: 14,
    color: '#666B66',
    textAlign: 'center',
  },
});

export default CategoryProductsScreen;
