import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type SwipeToStartButtonProps = {
  label?: string;
  onComplete: () => void;
};

const THUMB_SIZE = 44;
const HORIZONTAL_PADDING = 6;

export function SwipeToStartButton({
  label = 'Swipe to Get Started',
  onComplete,
}: SwipeToStartButtonProps) {
  const [trackWidth, setTrackWidth] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;
  const maxSlideRef = useRef(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    maxSlideRef.current = Math.max(
      0,
      trackWidth - THUMB_SIZE - HORIZONTAL_PADDING * 2,
    );
  }, [trackWidth]);

  const resetThumb = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
      bounciness: 6,
    }).start();
  };

  const triggerComplete = () => {
    const maxSlide = maxSlideRef.current;
    if (maxSlide <= 0) {
      onCompleteRef.current();
      return;
    }

    Animated.timing(translateX, {
      toValue: maxSlide,
      duration: 180,
      useNativeDriver: true,
    }).start(() => {
      translateX.setValue(0);
      onCompleteRef.current();
    });
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, gestureState) =>
          Math.abs(gestureState.dx) > 2,
        onPanResponderTerminationRequest: () => false,
        onPanResponderMove: (_, gestureState) => {
          const maxSlide = maxSlideRef.current;
          const clampedX = Math.max(0, Math.min(gestureState.dx, maxSlide));
          translateX.setValue(clampedX);
        },
        onPanResponderRelease: (_, gestureState) => {
          const maxSlide = maxSlideRef.current;
          const isTap = Math.abs(gestureState.dx) < 6 && Math.abs(gestureState.dy) < 6;
          if (isTap || (maxSlide > 0 && gestureState.dx >= maxSlide * 0.5)) {
            triggerComplete();
          } else {
            resetThumb();
          }
        },
        onPanResponderTerminate: () => {
          resetThumb();
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const handleLayout = (event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width);
  };

  return (
    <Pressable
      onLayout={handleLayout}
      onPress={triggerComplete}
      style={styles.track}
      accessibilityRole="button"
      accessibilityLabel={label}>
      <Animated.View
        {...panResponder.panHandlers}
        style={[styles.thumb, { transform: [{ translateX }] }]}>
        <View style={styles.arrowContainer}>
          <View style={styles.arrowStem} />
          <View style={styles.arrowHead} />
        </View>
      </Animated.View>

      <Text style={styles.label}>{label}</Text>

      <View style={styles.chevrons} pointerEvents="none">
        <View style={styles.chevron} />
        <View style={[styles.chevron, styles.secondChevron]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 56,
    borderRadius: 28,
    backgroundColor: '#116B22',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: HORIZONTAL_PADDING,
    position: 'relative',
    overflow: 'hidden',
  },
  thumb: {
    position: 'absolute',
    left: HORIZONTAL_PADDING,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  arrowContainer: {
    width: 16,
    height: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowStem: {
    width: 12,
    height: 1.8,
    backgroundColor: '#1A1A1A',
    borderRadius: 1,
  },
  arrowHead: {
    width: 7,
    height: 7,
    borderTopWidth: 1.8,
    borderRightWidth: 1.8,
    borderColor: '#1A1A1A',
    transform: [{ rotate: '45deg' }],
    marginLeft: -5,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  chevrons: {
    position: 'absolute',
    right: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chevron: {
    width: 7,
    height: 7,
    borderTopWidth: 1.6,
    borderRightWidth: 1.6,
    borderColor: 'rgba(255, 255, 255, 0.85)',
    transform: [{ rotate: '45deg' }],
  },
  secondChevron: {
    marginLeft: -2,
  },
});

export default SwipeToStartButton;
