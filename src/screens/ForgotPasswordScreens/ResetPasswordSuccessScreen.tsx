import React from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ResetPasswordSuccess'
>;

export function ResetPasswordSuccessScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const handleGoToLogin = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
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
                <View style={styles.thumbWrapper}>
                  <View style={styles.thumbCuff} />
                  <View style={styles.thumbHand}>
                    <View style={styles.thumbUp} />
                  </View>
                </View>
              </View>
            </View>
          </View>

          <Text style={styles.title}>Reset Password Success!</Text>
          <Text style={styles.subtitle}>
            Please login to{' '}
            <Text style={styles.brandHighlight}>Green Shop</Text> app again with
            {'\n'}your new password
          </Text>
        </View>

        <Pressable
          onPress={handleGoToLogin}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Go to Login">
          <Text style={styles.primaryButtonText}>Go to Login</Text>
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
    marginBottom: 28,
  },
  confettiDot: {
    position: 'absolute',
    borderRadius: 99,
  },
  dotTopLeft: {
    top: 16,
    left: 20,
    width: 12,
    height: 12,
    backgroundColor: '#BCE2C4',
  },
  dotTopRight: {
    top: 8,
    right: 12,
    width: 22,
    height: 22,
    backgroundColor: '#218A36',
  },
  dotBottomLeft: {
    bottom: 10,
    left: 14,
    width: 10,
    height: 10,
    backgroundColor: '#37A34C',
  },
  dotBottomRight: {
    bottom: 24,
    right: 16,
    width: 12,
    height: 12,
    backgroundColor: '#D4EED8',
  },
  sealOuter: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: '#A9DFB4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sealRotated: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: '#A9DFB4',
    transform: [{ rotate: '45deg' }],
  },
  sealInner: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  thumbCuff: {
    width: 7,
    height: 19,
    borderRadius: 2,
    borderWidth: 2.5,
    borderColor: '#116B22',
  },
  thumbHand: {
    width: 18,
    height: 19,
    borderRadius: 4,
    borderWidth: 2.5,
    borderColor: '#116B22',
    position: 'relative',
  },
  thumbUp: {
    position: 'absolute',
    top: -11,
    left: 1,
    width: 8,
    height: 11,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    borderWidth: 2.5,
    borderBottomWidth: 0,
    borderColor: '#116B22',
    backgroundColor: '#FFFFFF',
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
  brandHighlight: {
    color: '#116B22',
    fontWeight: '600',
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

export default ResetPasswordSuccessScreen;
