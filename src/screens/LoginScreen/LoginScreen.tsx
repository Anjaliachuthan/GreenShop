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

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export function LoginScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { setUserInfo, showModal } = useShop();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorField, setErrorField] = useState<{
    email?: string;
    password?: string;
  }>({});

  const goToDashboard = (userEmail: string, userName?: string) => {
    const resolvedName = userName || 'John Doe';
    setUserInfo(resolvedName, userEmail);
    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'Dashboard',
          params: {
            email: userEmail,
            userName: resolvedName,
          },
        },
      ],
    });
  };

  const handleLogin = () => {
    const errors: { email?: string; password?: string } = {};
    if (!email.trim() || !email.includes('@')) {
      errors.email = 'Please enter a valid email address';
    }
    if (!password.trim()) {
      errors.password = 'Please enter your password';
    }

    if (Object.keys(errors).length > 0) {
      setErrorField(errors);
      return;
    }

    setErrorField({});
    const derivedName = email.trim().split('@')[0];
    const formattedName =
      derivedName.toLowerCase() === 'johndoe'
        ? 'John Doe'
        : derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    goToDashboard(email.trim(), formattedName);
  };

  const handleSocialLogin = (provider: SocialProvider) => {
    goToDashboard(`johndoe@${provider.toLowerCase()}.com`, 'John Doe');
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
        <Text style={styles.title}>Login Account</Text>
        <Text style={styles.subtitle}>Welcome back to your account!</Text>

        <View style={styles.form}>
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

          <View style={styles.forgotRow}>
            <Pressable
              onPress={() => navigation.navigate('ForgotPassword')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Forgot Password">
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={handleLogin}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Login">
            <Text style={styles.primaryButtonText}>Login</Text>
          </Pressable>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or login with</Text>
          <View style={styles.dividerLine} />
        </View>

        <SocialAuthButtons
          actionPrefix="Login with"
          onPressProvider={handleSocialLogin}
        />

        <View style={styles.registerRow}>
          <Text style={styles.registerPrompt}>Don’t have an account? </Text>
          <Pressable
            onPress={() => navigation.navigate('Register')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Register">
            <Text style={styles.registerLink}>Register</Text>
          </Pressable>
        </View>

        <Text style={styles.legalText}>
          By clicking Login you agree to Green Shop{'\n'}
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
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: -2,
    marginBottom: 18,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#116B22',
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
  registerRow: {
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerPrompt: {
    fontSize: 14,
    color: '#222222',
  },
  registerLink: {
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

export default LoginScreen;
