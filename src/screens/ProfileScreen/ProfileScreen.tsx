import React, { useState } from 'react';
import {
  Modal,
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

type ProfileScreenProps = {
  onBack?: () => void;
  onSelectTab?: (tab: BottomTabKey) => void;
  onEditProfile: () => void;
  onComingSoon: (title: string) => void;
  onConfirmLogout: () => void;
  hideBottomBar?: boolean;
};

type MenuItem = {
  id: string;
  title: string;
  symbol: string;
  badge?: string;
  action: 'edit' | 'coming_soon' | 'logout';
};

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'notifications',
    title: 'Notifications',
    symbol: '\uD83D\uDD14',
    badge: '4',
    action: 'coming_soon',
  },
  {
    id: 'edit-profile',
    title: 'Edit Profile',
    symbol: '\uD83D\uDC64',
    action: 'edit',
  },
  {
    id: 'payment',
    title: 'Payment',
    symbol: '\uD83D\uDCB3',
    action: 'coming_soon',
  },
  {
    id: 'settings',
    title: 'Settings',
    symbol: '\u2699',
    action: 'coming_soon',
  },
  {
    id: 'help-center',
    title: 'Help Center',
    symbol: '?',
    action: 'coming_soon',
  },
  {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    symbol: '\uD83D\uDEE1',
    action: 'coming_soon',
  },
  {
    id: 'logout',
    title: 'Logout',
    symbol: '\u21AA',
    action: 'logout',
  },
];

export function ProfileScreen({
  onBack,
  onSelectTab,
  onEditProfile,
  onComingSoon,
  onConfirmLogout,
  hideBottomBar = false,
}: ProfileScreenProps) {
  const insets = useSafeAreaInsets();
  const { userName, userEmail } = useShop();
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleMenuPress = (item: MenuItem) => {
    if (item.action === 'edit') {
      onEditProfile();
      return;
    }
    if (item.action === 'logout') {
      setLogoutModalVisible(true);
      return;
    }
    onComingSoon(item.title);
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
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerRightSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.avatarSection}>
          <Pressable
            onPress={onEditProfile}
            style={styles.avatarWrapper}
            accessibilityRole="button"
            accessibilityLabel="Edit avatar and profile">
            <View style={styles.avatarCircle}>
              <View style={styles.avatarHead} />
              <View style={styles.avatarShoulders} />
            </View>
            <View style={styles.editBadge}>
              <Text style={styles.editBadgeIcon}>{'\u270E'}</Text>
            </View>
          </Pressable>

          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
        </View>

        <View style={styles.menuList}>
          {MENU_ITEMS.map(item => (
            <Pressable
              key={item.id}
              onPress={() => handleMenuPress(item)}
              style={({ pressed }) => [
                styles.menuRow,
                pressed && styles.menuRowPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={item.title}>
              <View style={styles.menuLeft}>
                <View style={styles.menuIconBox}>
                  <Text style={styles.menuSymbol}>{item.symbol}</Text>
                </View>
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>

              <View style={styles.menuRight}>
                {item.badge ? (
                  <View style={styles.countBadge}>
                    <Text style={styles.countBadgeText}>{item.badge}</Text>
                  </View>
                ) : null}
                <Text style={styles.chevronRight}>{'\u203A'}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {!hideBottomBar && onSelectTab ? (
        <BottomTabBar activeTab="Profile" onSelectTab={onSelectTab} />
      ) : null}

      <Modal
        visible={logoutModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLogoutModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Logout</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to logout from your Green Shop account?
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setLogoutModalVisible(false)}
                style={styles.modalCancelBtn}
                accessibilityRole="button"
                accessibilityLabel="Cancel Logout">
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setLogoutModalVisible(false);
                  onConfirmLogout();
                }}
                style={styles.modalConfirmBtn}
                accessibilityRole="button"
                accessibilityLabel="Confirm Logout">
                <Text style={styles.modalConfirmText}>Logout</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#181818',
  },
  headerRightSpacer: {
    width: 42,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  avatarWrapper: {
    width: 92,
    height: 92,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircle: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#757875',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarHead: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginBottom: 4,
  },
  avatarShoulders: {
    width: 30,
    height: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: '#FFFFFF',
  },
  editBadge: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F56A00',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBadgeIcon: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  userName: {
    marginTop: 12,
    fontSize: 19,
    fontWeight: '700',
    color: '#181818',
  },
  userEmail: {
    marginTop: 4,
    fontSize: 13.5,
    color: '#666B66',
  },
  menuList: {
    gap: 10,
  },
  menuRow: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEEEC',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuRowPressed: {
    backgroundColor: '#F6F8F6',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIconBox: {
    width: 24,
    alignItems: 'center',
  },
  menuSymbol: {
    fontSize: 16,
    color: '#222222',
  },
  menuTitle: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#3A3E3A',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  countBadge: {
    minWidth: 24,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#11A832',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  countBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  chevronRight: {
    fontSize: 20,
    color: '#A8ADA8',
    marginTop: -2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#181818',
    textAlign: 'center',
  },
  modalMessage: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
    color: '#666B66',
    textAlign: 'center',
  },
  modalActions: {
    marginTop: 22,
    flexDirection: 'row',
    gap: 12,
  },
  modalCancelBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#D6D9D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#222222',
  },
  modalConfirmBtn: {
    flex: 1,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalConfirmText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default ProfileScreen;
