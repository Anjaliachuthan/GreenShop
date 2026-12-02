import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import AuthInput from '../../components/AuthInput';
import SocialAuthButtons, {
  SocialProvider,
} from '../../components/SocialAuthButtons';
import { useShop } from '../../context/ShopContext';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

export function RegisterScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { showModal } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorField, setErrorField] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const handleRegister = () => {
    const errors: { name?: string; email?: string; password?: string } = {};
    if (!name.trim()) {
      errors.name = 'Please enter your name';
    }
    if (!email.trim() || !email.includes('@')) {
      errors.email = 'Please enter a valid email address';
    }
    if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(errors).length > 0) {
      setErrorField(errors);
      return;
    }

    setErrorField({});
    navigation.navigate('OtpVerification', {
      email: email.trim(),
      userName: name.trim(),
    });
  };

  const handleSocialRegister = (provider: SocialProvider) => {
    navigation.navigate('OtpVerification', {
      email: `johndoe@${provider.toLowerCase()}.com`,
      userName: 'John Doe',
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top + 32, 54),
            paddingBottom: Math.max(insets.bottom + 20, 28),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Register Account</Text>
        <Text style={styles.subtitle}>Let’s create your account first!</Text>

        <View style={styles.form}>
          <AuthInput
            icon="person"
            label="Enter your name"
            placeholder="John Doe"
            value={name}
            onChangeText={text => {
              setName(text);
              if (errorField.name) {
                setErrorField(prev => ({ ...prev, name: undefined }));
              }
            }}
            autoCapitalize="words"
            errorText={errorField.name}
          />

          <AuthInput
            icon="email"
            label="Enter your email"
            placeholder="johndoe@gmail.com"
            value={email}
            onChangeText={text => {
              setEmail(text);
              if (errorField.email) {
                setErrorField(prev => ({ ...prev, email: undefined }));
              }
            }}
            keyboardType="email-address"
            errorText={errorField.email}
          />

          <AuthInput
            icon="key"
            placeholder="Password"
            value={password}
            onChangeText={text => {
              setPassword(text);
              if (errorField.password) {
                setErrorField(prev => ({ ...prev, password: undefined }));
              }
            }}
            secureTextEntry
            errorText={errorField.password}
          />

          <Pressable
            onPress={handleRegister}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Register">
            <Text style={styles.primaryButtonText}>Register</Text>
          </Pressable>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or register with</Text>
          <View style={styles.dividerLine} />
        </View>

        <SocialAuthButtons
          actionPrefix="Register with"
          onPressProvider={handleSocialRegister}
        />

        <View style={styles.loginRow}>
          <Text style={styles.loginPrompt}>Already have an account? </Text>
          <Pressable
            onPress={() => navigation.navigate('Login')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Login">
            <Text style={styles.loginLink}>Login</Text>
          </Pressable>
        </View>

        <Text style={styles.legalText}>
          By clicking Register you agree to Green Shop{'\n'}
          <Text
            style={styles.legalLink}
            onPress={() =>
              showModal('Term of Use', 'Green Shop Terms of Use apply.')
            }>
            Term of Use
          </Text>{' '}
          and{' '}
          <Text
            style={styles.legalLink}
            onPress={() =>
              showModal('Privacy Policy', 'Green Shop Privacy Policy applies.')
            }>
            Privacy Policy
          </Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#181818',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#666B66',
    textAlign: 'center',
  },
  form: {
    marginTop: 24,
  },
  primaryButton: {
    marginTop: 8,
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
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 22,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ECEEEC',
  },
  dividerText: {
    marginHorizontal: 14,
    fontSize: 13,
    color: '#666B66',
  },
  loginRow: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginPrompt: {
    fontSize: 14,
    color: '#222222',
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#116B22',
    textDecorationLine: 'underline',
  },
  legalText: {
    marginTop: 18,
    fontSize: 12,
    lineHeight: 18,
    color: '#555A55',
    textAlign: 'center',
  },
  legalLink: {
    color: '#116B22',
    fontWeight: '600',
  },
});

export default RegisterScreen;
