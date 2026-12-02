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
import BackButton from '../../components/BackButton';
import BottomTabBar, { BottomTabKey } from '../../components/BottomTabBar';
import ProductCard from '../../components/ProductCard';
import { useShop } from '../../context/ShopContext';
import { CATALOG_PRODUCTS, VerticalKey } from '../CatalogData/catalogData';

type FavoriteScreenProps = {
  onBack?: () => void;
  onSelectTab?: (tab: BottomTabKey) => void;
  hideBottomBar?: boolean;
};

const CATEGORY_FILTERS: { key: VerticalKey; label: string }[] = [
  { key: 'garden', label: 'Garden' },
  { key: 'grocery', label: 'Grocery' },
  { key: 'restaurant', label: 'Restaurant' },
  { key: 'hardware', label: 'Hardware' },
];

export function FavoriteScreen({
  onBack,
  onSelectTab,
  hideBottomBar = false,
}: FavoriteScreenProps) {
  const insets = useSafeAreaInsets();
  const { favorites, showModal } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVertical, setSelectedVertical] = useState<VerticalKey | null>(
    null,
  );

  const favoriteItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter(item => {
      if (!favorites[item.id]) {
        return false;
      }
      if (selectedVertical && item.vertical !== selectedVertical) {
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
  }, [favorites, selectedVertical, searchQuery]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top + 10, 26) },
        ]}>
        <BackButton onPress={() => onBack?.()} />
        <Text style={styles.headerTitle}>Favorite</Text>
        <Pressable
          onPress={() =>
            showModal(
              'Favorites',
              `You have ${favoriteItems.length} saved item(s).`,
            )
          }
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="Favorite options">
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
            placeholder="Search for 'Restaurant'"
            placeholderTextColor="#8B8F8B"
            style={styles.searchInput}
          />
        </View>
        <Pressable
          onPress={() => setSelectedVertical(null)}
          style={styles.filterButton}
          accessibilityRole="button"
          accessibilityLabel="Reset favorite filter">
          <View style={styles.sliderLines}>
            <View style={styles.sliderBar} />
            <View style={styles.sliderBar} />
            <View style={styles.sliderBar} />
          </View>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsRow}>
        {CATEGORY_FILTERS.map(cat => {
          const isActive = selectedVertical === cat.key;
          return (
            <Pressable
              key={cat.key}
              onPress={() =>
                setSelectedVertical(prev => (prev === cat.key ? null : cat.key))
              }
              style={[styles.chip, isActive && styles.chipActive]}
              accessibilityRole="button"
              accessibilityLabel={`Filter favorites by ${cat.label}`}>
              <Text
                style={[styles.chipText, isActive && styles.chipTextActive]}>
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridScroll}>
        {favoriteItems.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No favorites yet</Text>
            <Text style={styles.emptySubtitle}>
              Tap the heart icon on any product to add it to your favorites.
            </Text>
          </View>
        ) : (
          <View style={styles.gridWrap}>
            {favoriteItems.map(item => (
              <ProductCard key={item.id} item={item} variant="grid" />
            ))}
          </View>
        )}
      </ScrollView>

      {!hideBottomBar && onSelectTab ? (
        <BottomTabBar activeTab="Favorite" onSelectTab={onSelectTab} />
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
  chipsScroll: {
    flexGrow: 0,
    marginTop: 14,
    marginBottom: 12,
  },
  chipsRow: {
    paddingHorizontal: 18,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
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
  gridScroll: {
    paddingHorizontal: 18,
    paddingBottom: 24,
    flexGrow: 1,
  },
  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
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

export default FavoriteScreen;
