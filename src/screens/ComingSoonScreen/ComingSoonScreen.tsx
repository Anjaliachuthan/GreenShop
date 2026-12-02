import React from 'react';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BackButton from '../../components/BackButton';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ComingSoon'
>;
type ComingSoonRouteProp = RouteProp<RootStackParamList, 'ComingSoon'>;

export function ComingSoonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ComingSoonRouteProp>();
  const insets = useSafeAreaInsets();
  const title = route.params?.title || 'Feature';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top + 10, 26) },
        ]}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>{title}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.centerContent}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>SOON</Text>
        </View>

        <Text style={styles.title}>Coming Soon</Text>
        <Text style={styles.subtitle}>
          {title} is currently under development and will be available in a
          future update of Green Shop.
        </Text>
      </View>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom + 18, 28) },
        ]}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Go Back">
          <Text style={styles.primaryButtonText}>Go Back</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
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
  headerSpacer: {
    width: 42,
  },
  centerContent: {
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  badge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#E8F5EA',
    borderWidth: 2,
    borderColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  badgeText: {
    color: '#116B22',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#181818',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
    color: '#666B66',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 24,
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

export default ComingSoonScreen;
