import React from 'react';
import {
  Pressable,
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
import { maskEmail } from '../../utils/maskEmail';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CheckMailbox'
>;
type MailboxRouteProp = RouteProp<RootStackParamList, 'CheckMailbox'>;

export function CheckMailboxScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<MailboxRouteProp>();
  const insets = useSafeAreaInsets();
  const { showModal } = useShop();
  const email = route.params?.email || 'johndoe@gmail.com';
  const masked = maskEmail(email);

  const handleOpenResetLink = () => {
    navigation.navigate('CreateNewPassword', { email });
  };

  const handleResendEmail = () => {
    showModal(
      'Email Sent',
      `We re-sent the password reset link to ${masked}.`,
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View
        style={[
          styles.inner,
          {
            paddingTop: Math.max(insets.top + 12, 28),
            paddingBottom: Math.max(insets.bottom + 18, 28),
          },
        ]}>
        <BackButton onPress={() => navigation.goBack()} />

        <View style={styles.centerContent}>
          <Pressable
            onPress={handleOpenResetLink}
            style={styles.mailIllustration}
            accessibilityRole="button"
            accessibilityLabel="Open reset password link">
            <View style={styles.mailCard}>
              <View style={styles.mailFlap} />
            </View>
            <View style={styles.mailArrowBadge}>
              <View style={styles.arrowDiagStem} />
              <View style={styles.arrowDiagHead} />
            </View>
          </Pressable>

          <Text style={styles.title}>Check your mailbox</Text>
          <Text style={styles.subtitle}>
            Click the link sent to {masked} before reset{'\n'}your password
          </Text>

          <Pressable
            onPress={handleOpenResetLink}
            style={styles.openLinkButton}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Proceed to Create New Password">
            <Text style={styles.openLinkText}>Open Reset Link</Text>
          </Pressable>
        </View>

        <Pressable
          onPress={handleResendEmail}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Re-send Email">
          <Text style={styles.primaryButtonText}>Re-send Email</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  centerContent: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  mailIllustration: {
    width: 84,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 26,
  },
  mailCard: {
    width: 66,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#1B822D',
    overflow: 'hidden',
    alignItems: 'center',
  },
  mailFlap: {
    width: 44,
    height: 44,
    borderRightWidth: 3.5,
    borderBottomWidth: 3.5,
    borderColor: '#FFFFFF',
    borderRadius: 4,
    transform: [{ rotate: '45deg' }],
    marginTop: -23,
  },
  mailArrowBadge: {
    position: 'absolute',
    left: 2,
    bottom: 2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#116B22',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowDiagStem: {
    width: 12,
    height: 2.2,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
    transform: [{ rotate: '-45deg' }],
  },
  arrowDiagHead: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 8,
    height: 8,
    borderTopWidth: 2.2,
    borderRightWidth: 2.2,
    borderColor: '#FFFFFF',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#181818',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
    color: '#666B66',
    textAlign: 'center',
  },
  openLinkButton: {
    marginTop: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  openLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#116B22',
    textDecorationLine: 'underline',
  },
  primaryButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default CheckMailboxScreen;
