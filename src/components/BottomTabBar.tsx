import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShop } from '../context/ShopContext';

export type BottomTabKey = 'Home' | 'Favorite' | 'My Cart' | 'Orders' | 'Profile';

const TABS: BottomTabKey[] = [
  'Home',
  'Favorite',
  'My Cart',
  'Orders',
  'Profile',
];

type BottomTabBarProps = {
  activeTab: BottomTabKey;
  onSelectTab: (tab: BottomTabKey) => void;
};

function TabIcon({ tab, active }: { tab: BottomTabKey; active: boolean }) {
  const color = active ? '#116B22' : '#4A4E4A';
  if (tab === 'Home') {
    return (
      <View style={styles.tabIconBox}>
        <View
          style={[
            styles.houseRoof,
            active ? styles.houseRoofActive : styles.houseRoofInactive,
          ]}
        />
        <View
          style={[
            styles.houseBody,
            active ? styles.houseBodyActive : styles.houseBodyInactive,
          ]}
        />
      </View>
    );
  }
  if (tab === 'Favorite') {
    return (
      <Text style={[styles.tabSymbol, { color }]}>
        {active ? '\u2665' : '\u2661'}
      </Text>
    );
  }
  if (tab === 'My Cart') {
    return (
      <View style={styles.tabIconBox}>
        <View style={[styles.bagHandle, { borderColor: color }]} />
        <View style={[styles.bagBody, { borderColor: color }]} />
      </View>
    );
  }
  if (tab === 'Orders') {
    return (
      <View style={styles.tabIconBox}>
        <View style={[styles.basketRim, { borderColor: color }]} />
        <View style={[styles.basketBody, { borderColor: color }]}>
          <View style={[styles.basketCheck, { borderColor: color }]} />
        </View>
      </View>
    );
  }
  return (
    <View style={styles.tabIconBox}>
      <View style={[styles.userHead, { borderColor: color }]} />
      <View style={[styles.userShoulders, { borderColor: color }]} />
    </View>
  );
}

export function BottomTabBar({ activeTab, onSelectTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { totalCartItems } = useShop();

  return (
    <View
      style={[
        styles.bottomBar,
        { paddingBottom: Math.max(insets.bottom + 4, 10) },
      ]}>
      {TABS.map(tab => {
        const isActive = activeTab === tab;
        return (
          <Pressable
            key={tab}
            onPress={() => onSelectTab(tab)}
            style={styles.tabItem}
            accessibilityRole="button"
            accessibilityLabel={tab}>
            <View>
              <TabIcon tab={tab} active={isActive} />
              {tab === 'My Cart' && totalCartItems > 0 ? (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{totalCartItems}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {tab}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEF0EE',
    paddingTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabIconBox: {
    width: 22,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabSymbol: {
    fontSize: 19,
    lineHeight: 20,
  },
  houseRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 9,
    borderRightWidth: 9,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  houseRoofActive: {
    borderBottomColor: '#116B22',
  },
  houseRoofInactive: {
    borderBottomColor: '#4A4E4A',
  },
  houseBody: {
    width: 14,
    height: 10,
    borderWidth: 1.6,
    borderTopWidth: 0,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  houseBodyActive: {
    backgroundColor: '#116B22',
    borderColor: '#116B22',
  },
  houseBodyInactive: {
    borderColor: '#4A4E4A',
  },
  bagHandle: {
    width: 8,
    height: 5,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    borderWidth: 1.5,
    borderBottomWidth: 0,
  },
  bagBody: {
    width: 15,
    height: 12,
    borderRadius: 3,
    borderWidth: 1.5,
  },
  basketRim: {
    width: 18,
    height: 4,
    borderRadius: 2,
    borderWidth: 1.5,
  },
  basketBody: {
    width: 15,
    height: 10,
    borderWidth: 1.5,
    borderTopWidth: 0,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  basketCheck: {
    width: 6,
    height: 4,
    borderLeftWidth: 1.4,
    borderBottomWidth: 1.4,
    transform: [{ rotate: '-45deg' }],
    marginTop: -2,
  },
  userHead: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    marginBottom: 2,
  },
  userShoulders: {
    width: 14,
    height: 7,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderWidth: 1.5,
    borderBottomWidth: 0,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -9,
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
    fontSize: 10,
    fontWeight: '700',
  },
  tabLabel: {
    fontSize: 11,
    color: '#555A55',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#116B22',
    fontWeight: '700',
  },
});

export default BottomTabBar;
