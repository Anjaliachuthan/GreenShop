/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import OnboardingScreen from '../src/screens/OnboardingScreen/OnboardingScreen';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: mockNavigate,
    }),
  };
});

const INITIAL_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 44, left: 0, right: 0, bottom: 34 },
};

describe('OnboardingScreen', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockNavigate.mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('renders all 4 onboarding slides, auto-swipes every 3s, and triggers buttons', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={INITIAL_METRICS}>
          <OnboardingScreen />
        </SafeAreaProvider>,
      );
    });

    const root = renderer!.root;
    const allText = JSON.stringify(renderer!.toJSON());

    expect(allText).toContain('Start Your Journey');
    expect(allText).toContain('Green Shop!');
    expect(allText).toContain('Curated Categories');
    expect(allText).toContain('Be Part of Our');
    expect(allText).toContain('Login or Sign Up');

    // Verify 3-second auto-swipe advances through slides 0 -> 1 -> 2 -> 3
    const flatList = root.findByProps({ horizontal: true });
    const scrollToOffsetSpy = jest.spyOn(
      flatList.instance,
      'scrollToOffset',
    );

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(3000);
    });
    expect(scrollToOffsetSpy).toHaveBeenCalledTimes(1);

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(3000);
    });
    expect(scrollToOffsetSpy).toHaveBeenCalledTimes(2);

    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(3000);
    });
    expect(scrollToOffsetSpy).toHaveBeenCalledTimes(3);

    // Stops auto-swiping on the 4th slide
    await ReactTestRenderer.act(async () => {
      jest.advanceTimersByTime(6000);
    });
    expect(scrollToOffsetSpy).toHaveBeenCalledTimes(3);

    // Pressing "Swipe to Get Started" scrolls to the 4th slide
    const swipeButtons = root.findAll(
      node =>
        node.props?.accessibilityLabel === 'Swipe to Get Started' &&
        typeof node.props?.onPress === 'function',
    );
    expect(swipeButtons.length).toBe(3);

    await ReactTestRenderer.act(async () => {
      swipeButtons[0].props.onPress();
      jest.advanceTimersByTime(250);
    });
    expect(scrollToOffsetSpy).toHaveBeenCalledTimes(4);

    // Pressing Login and Sign In buttons navigate to the registered routes
    const loginButton = root.find(
      node =>
        node.props?.accessibilityLabel === 'Login' &&
        typeof node.props?.onPress === 'function',
    );
    const signInButton = root.find(
      node =>
        node.props?.accessibilityLabel === 'Sign In' &&
        typeof node.props?.onPress === 'function',
    );

    await ReactTestRenderer.act(async () => {
      loginButton.props.onPress();
    });
    expect(mockNavigate).toHaveBeenCalledWith('Login');

    await ReactTestRenderer.act(async () => {
      signInButton.props.onPress();
    });
    expect(mockNavigate).toHaveBeenCalledWith('Register');

    await ReactTestRenderer.act(async () => {
      renderer!.unmount();
    });
  }, 15000);
});
