import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import AuthInput from '../../components/AuthInput';
import BackButton from '../../components/BackButton';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ForgotPassword'
>;

export function ForgotPasswordScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>();

  const handleSendEmail = () => {
    if (!email.trim() || !email.includes('@')) {
      setErrorText('Please enter a valid email address');
      return;
    }
    setErrorText(undefined);
    navigation.navigate('CheckMailbox', { email: email.trim() });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" />
      <View
        style={[
          styles.inner,
          {
            paddingTop: Math.max(insets.top + 12, 28),
            paddingBottom: Math.max(insets.bottom + 18, 28),
          },
        ]}>
        <View>
          <BackButton onPress={() => navigation.goBack()} />

          <Text style={styles.title}>Forgot your password?</Text>
          <Text style={styles.subtitle}>
            Please enter your email address account to send{'\n'}the link
            verification to reset your password
          </Text>

          <View style={styles.form}>
            <AuthInput
              icon="email"
              label="Enter your email"
              placeholder="johndoe@gmail.com"
              value={email}
              onChangeText={text => {
                setEmail(text);
                if (errorText) {
                  setErrorText(undefined);
                }
              }}
              keyboardType="email-address"
              errorText={errorText}
            />
          </View>
        </View>

        <Pressable
          onPress={handleSendEmail}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Send Email">
          <Text style={styles.primaryButtonText}>Send Email</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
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
  title: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: '700',
    color: '#181818',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 13.5,
    lineHeight: 20,
    fontStyle: 'italic',
    color: '#666B66',
    textAlign: 'center',
  },
  form: {
    marginTop: 28,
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

export default ForgotPasswordScreen;
