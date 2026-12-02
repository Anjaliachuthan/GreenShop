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
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AuthInput from '../../components/AuthInput';
import BackButton from '../../components/BackButton';
import { RootStackParamList } from '../../navigation/types';
import { maskEmail } from '../../utils/maskEmail';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CreateNewPassword'
>;
type CreatePwdRouteProp = RouteProp<RootStackParamList, 'CreateNewPassword'>;

export function CreateNewPasswordScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CreatePwdRouteProp>();
  const insets = useSafeAreaInsets();
  const masked = maskEmail(route.params?.email || 'johndoe@gmail.com');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mismatch =
    (confirmPassword.length > 0 || submitted) &&
    newPassword !== confirmPassword;
  const tooShort = submitted && newPassword.length < 6;

  const confirmError = mismatch
    ? "The password confirmation doesn't match!"
    : undefined;
  const passwordError = tooShort
    ? 'Password must be at least 6 characters'
    : undefined;

  const handleResetPassword = () => {
    setSubmitted(true);
    if (newPassword.length < 6 || newPassword !== confirmPassword) {
      return;
    }
    navigation.navigate('ResetPasswordSuccess');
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

          <Text style={styles.title}>Create new password</Text>
          <Text style={styles.subtitle}>
            Create new strong password for updating{'\n'}
            {masked}
          </Text>

          <View style={styles.form}>
            <AuthInput
              icon="key"
              label="New password"
              placeholder="Enter new password"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              errorText={passwordError}
            />

            <AuthInput
              icon="key"
              label="Re-enter new password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              errorText={confirmError}
            />
          </View>
        </View>

        <Pressable
          onPress={handleResetPassword}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Reset Password">
          <Text style={styles.primaryButtonText}>Reset Password</Text>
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

export default CreateNewPasswordScreen;
