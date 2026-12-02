import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export type SocialProvider = 'Google' | 'Apple' | 'Facebook';

type SocialAuthButtonsProps = {
  actionPrefix: 'Register with' | 'Login with';
  onPressProvider: (provider: SocialProvider) => void;
};

const PROVIDERS: SocialProvider[] = ['Google', 'Apple', 'Facebook'];

function ProviderBadge({ provider }: { provider: SocialProvider }) {
  if (provider === 'Google') {
    return (
      <View style={styles.googleBadge}>
        <Text style={styles.googleText}>G</Text>
      </View>
    );
  }
  if (provider === 'Apple') {
    return (
      <View style={styles.appleBadge}>
        <View style={styles.appleLeaf} />
        <View style={styles.appleBody} />
      </View>
    );
  }
  return (
    <View style={styles.facebookBadge}>
      <Text style={styles.facebookText}>f</Text>
    </View>
  );
}

export function SocialAuthButtons({
  actionPrefix,
  onPressProvider,
}: SocialAuthButtonsProps) {
  return (
    <View style={styles.container}>
      {PROVIDERS.map(provider => {
        const label = `${actionPrefix} ${provider}`;
        return (
          <Pressable
            key={provider}
            onPress={() => onPressProvider(provider)}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={label}>
            <ProviderBadge provider={provider} />
            <Text style={styles.buttonText}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  button: {
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#D6D9D6',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonPressed: {
    backgroundColor: '#F5F7F5',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#181818',
  },
  googleBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#4285F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EA4335',
  },
  appleBadge: {
    width: 20,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appleLeaf: {
    width: 5,
    height: 4,
    borderTopLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: '#000000',
    marginLeft: 3,
    marginBottom: 1,
  },
  appleBody: {
    width: 14,
    height: 14,
    borderRadius: 6,
    backgroundColor: '#000000',
  },
  facebookBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#1877F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  facebookText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: -1,
  },
});

export default SocialAuthButtons;
