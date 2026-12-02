import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import SwipeToStartButton from '../../components/SwipeToStartButton';
import { RootStackParamList } from '../../navigation/types';
import { ONBOARDING_SLIDES, OnboardingSlide } from './onboardingData';

const AUTO_SWIPE_INTERVAL_MS = 3000;
const INTRO_DOT_COUNT = 3;
const FADE_STEPS = 28;

const FADE_LAYERS = Array.from({ length: FADE_STEPS }, (_, idx) => {
  const progress = idx / (FADE_STEPS - 1);
  const alpha = Number(((1 - progress) * (1 - progress)).toFixed(3));
  return { key: `fade-${idx}`, alpha };
});

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Onboarding'
>;

export function OnboardingScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList<OnboardingSlide>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      const clampedIndex = Math.max(
        0,
        Math.min(index, ONBOARDING_SLIDES.length - 1),
      );
      setCurrentIndex(clampedIndex);
      flatListRef.current?.scrollToOffset({
        offset: clampedIndex * width,
        animated: true,
      });
    },
    [width],
  );

  useEffect(() => {
    if (isDragging || currentIndex >= ONBOARDING_SLIDES.length - 1) {
      return;
    }

    const timer = setTimeout(() => {
      goToSlide(currentIndex + 1);
    }, AUTO_SWIPE_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [currentIndex, isDragging, goToSlide]);

  const handleMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    setIsDragging(false);
    if (width <= 0) {
      return;
    }
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    if (nextIndex !== currentIndex) {
      setCurrentIndex(
        Math.max(0, Math.min(nextIndex, ONBOARDING_SLIDES.length - 1)),
      );
    }
  };

  const handleGetStarted = useCallback(() => {
    goToSlide(ONBOARDING_SLIDES.length - 1);
  }, [goToSlide]);

  const handleLoginPress = () => {
    navigation.navigate('Login');
  };

  const handleSignInPress = () => {
    navigation.navigate('Register');
  };

  const topContentOffset = Math.max(insets.top + 38, 62);
  const bottomContentOffset = Math.max(insets.bottom + 24, 34);
  const solidTopHeight = topContentOffset + 105;

  const renderSlide = ({ item }: { item: OnboardingSlide }) => {
    return (
      <View style={[styles.slide, { width, height }]}>
        <Image
          source={item.image}
          style={[
            styles.backgroundImage,
            item.isAuthSlide ? styles.authImage : styles.introImage,
          ]}
          resizeMode="cover"
        />

        <View style={styles.topFadeContainer} pointerEvents="none">
          <View style={[styles.solidWhiteTop, { height: solidTopHeight }]} />
          {FADE_LAYERS.map(layer => (
            <View
              key={layer.key}
              style={[
                styles.fadeSlice,
                { backgroundColor: `rgba(255, 255, 255, ${layer.alpha})` },
              ]}
            />
          ))}
        </View>

        <View style={[styles.headerContent, { paddingTop: topContentOffset }]}>
          <Text style={styles.title}>
            {item.titlePrefix}
            {item.titleHighlight ? (
              <Text style={styles.titleHighlight}>{item.titleHighlight}</Text>
            ) : null}
          </Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>

        <View
          style={[styles.footerContent, { paddingBottom: bottomContentOffset }]}>
          {item.isAuthSlide ? (
            <View style={styles.authActions}>
              <Pressable
                onPress={handleLoginPress}
                style={({ pressed }) => [
                  styles.loginButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Login">
                <Text style={styles.loginButtonText}>Login</Text>
              </Pressable>

              <View style={styles.signInRow}>
                <Text style={styles.signInPrompt}>
                  Already have an account?{' '}
                </Text>
                <Pressable
                  onPress={handleSignInPress}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Sign In">
                  <Text style={styles.signInLink}>Sign In</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.introActions}>
              <View style={styles.dotsRow}>
                {Array.from({ length: INTRO_DOT_COUNT }, (_, dotIdx) => {
                  const isActive = dotIdx === currentIndex;
                  return (
                    <Pressable
                      key={`dot-${dotIdx}`}
                      onPress={() => goToSlide(dotIdx)}
                      hitSlop={8}
                      accessibilityRole="button"
                      accessibilityLabel={`Go to slide ${dotIdx + 1}`}
                      style={[
                        styles.dot,
                        isActive ? styles.activeDot : styles.inactiveDot,
                      ]}
                    />
                  );
                })}
              </View>

              <SwipeToStartButton
                label="Swipe to Get Started"
                onComplete={handleGetStarted}
              />
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={item => item.id}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onScrollBeginDrag={() => setIsDragging(true)}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  slide: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
  },
  backgroundImage: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
  },
  introImage: {
    top: '16%',
    height: '84%',
  },
  authImage: {
    top: '8%',
    height: '92%',
  },
  topFadeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  solidWhiteTop: {
    backgroundColor: '#FFFFFF',
  },
  fadeSlice: {
    height: 5,
    width: '100%',
  },
  headerContent: {
    paddingHorizontal: 28,
    zIndex: 2,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '700',
    color: '#181818',
    letterSpacing: -0.3,
  },
  titleHighlight: {
    color: '#116B22',
    fontStyle: 'italic',
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
    color: '#555555',
  },
  footerContent: {
    paddingHorizontal: 24,
    zIndex: 2,
  },
  introActions: {
    gap: 18,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: '#116B22',
  },
  inactiveDot: {
    backgroundColor: '#D4D7D4',
  },
  authActions: {
    gap: 18,
  },
  loginButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  signInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInPrompt: {
    fontSize: 14,
    color: '#222222',
  },
  signInLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#116B22',
    textDecorationLine: 'underline',
  },
});

export default OnboardingScreen;
