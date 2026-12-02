import React from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'PaymentSuccess'
>;

export function PaymentSuccessScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const handleContinueShopping = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard', params: { initialTab: 'Home' } }],
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View
        style={[
          styles.inner,
          {
            paddingTop: Math.max(insets.top + 24, 48),
            paddingBottom: Math.max(insets.bottom + 18, 28),
          },
        ]}>
        <View style={styles.spacer} />

        <View style={styles.centerContent}>
          <View style={styles.badgeStage}>
            <View style={[styles.confettiDot, styles.dotTopLeft]} />
            <View style={[styles.confettiDot, styles.dotTopRight]} />
            <View style={[styles.confettiDot, styles.dotBottomLeft]} />
            <View style={[styles.confettiDot, styles.dotBottomRight]} />

            <View style={styles.sealOuter}>
              <View style={styles.sealRotated} />
              <View style={styles.sealInner}>
                <View style={styles.checkMark} />
              </View>
            </View>
          </View>

          <Text style={styles.title}>Payment Success</Text>
          <Text style={styles.subtitle}>
            Congratulations, your order has been successfully{'\n'}created and
            will be prepared soon.
          </Text>
        </View>

        <Pressable
          onPress={handleContinueShopping}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Continue Shopping">
          <Text style={styles.primaryButtonText}>Continue Shopping</Text>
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
  spacer: {
    height: 24,
  },
  centerContent: {
    alignItems: 'center',
  },
  badgeStage: {
    width: 170,
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  confettiDot: {
    position: 'absolute',
    borderRadius: 99,
  },
  dotTopLeft: {
    top: 22,
    left: 18,
    width: 12,
    height: 12,
    backgroundColor: '#BCE2C4',
  },
  dotTopRight: {
    top: 10,
    right: 12,
    width: 22,
    height: 22,
    backgroundColor: '#218A36',
  },
  dotBottomLeft: {
    bottom: 12,
    left: 14,
    width: 10,
    height: 10,
    backgroundColor: '#37A34C',
  },
  dotBottomRight: {
    bottom: 24,
    right: 14,
    width: 12,
    height: 12,
    backgroundColor: '#D4EED8',
  },
  sealOuter: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: '#32A849',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sealRotated: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: '#32A849',
    transform: [{ rotate: '45deg' }],
  },
  sealInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    width: 30,
    height: 16,
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    borderColor: '#116B22',
    transform: [{ rotate: '-45deg' }],
    marginTop: -6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#181818',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 13.5,
    lineHeight: 20,
    color: '#666B66',
    textAlign: 'center',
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

export default PaymentSuccessScreen;
