import React, { useEffect } from 'react';
import { Image, StatusBar, StyleSheet, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

const splashLogo = require('../../assets/splashimage.png');
const SPLASH_DURATION_MS = 2000;

type SplashscreenProps = {
  navigation?: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

export function Splashscreen({ navigation }: SplashscreenProps) {
  useEffect(() => {
    if (!navigation) {
      return;
    }

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Image
        source={splashLogo}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Green Shop logo"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '82%',
    maxWidth: 340,
    aspectRatio: 1,
  },
});

export default Splashscreen;
