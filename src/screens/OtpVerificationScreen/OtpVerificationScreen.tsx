import React, { useEffect, useState } from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BackButton from '../../components/BackButton';
import { useShop } from '../../context/ShopContext';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'OtpVerification'
>;
type OtpRouteProp = RouteProp<RootStackParamList, 'OtpVerification'>;

const OTP_LENGTH = 6;
const INITIAL_SECONDS = 59;

type KeypadItem = {
  digit: string;
  letters?: string;
  type: 'digit' | 'empty' | 'backspace';
};

const KEYPAD_ROWS: KeypadItem[][] = [
  [
    { digit: '1', type: 'digit' },
    { digit: '2', letters: 'abc', type: 'digit' },
    { digit: '3', letters: 'def', type: 'digit' },
  ],
  [
    { digit: '4', letters: 'ghi', type: 'digit' },
    { digit: '5', letters: 'jkl', type: 'digit' },
    { digit: '6', letters: 'mno', type: 'digit' },
  ],
  [
    { digit: '7', letters: 'pqrs', type: 'digit' },
    { digit: '8', letters: 'tuv', type: 'digit' },
    { digit: '9', letters: 'wxyz', type: 'digit' },
  ],
  [
    { digit: '', type: 'empty' },
    { digit: '0', type: 'digit' },
    { digit: 'backspace', type: 'backspace' },
  ],
];

export function OtpVerificationScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<OtpRouteProp>();
  const insets = useSafeAreaInsets();
  const { setUserInfo, showModal } = useShop();

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }
    const timer = setTimeout(() => {
      setSecondsLeft(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const activeIndex = digits.findIndex(d => d === '');
  const formattedTime = `00:${String(secondsLeft).padStart(2, '0')}`;

  const handleDigitPress = (digit: string) => {
    const nextIdx = digits.findIndex(d => d === '');
    if (nextIdx === -1) {
      return;
    }
    setDigits(prev => {
      const copy = [...prev];
      copy[nextIdx] = digit;
      return copy;
    });
  };

  const handleBackspace = () => {
    let lastFilled = -1;
    for (let i = digits.length - 1; i >= 0; i -= 1) {
      if (digits[i] !== '') {
        lastFilled = i;
        break;
      }
    }
    if (lastFilled === -1) {
      return;
    }
    setDigits(prev => {
      const copy = [...prev];
      copy[lastFilled] = '';
      return copy;
    });
  };

  const handleResend = () => {
    setDigits(Array(OTP_LENGTH).fill(''));
    setSecondsLeft(INITIAL_SECONDS);
    showModal(
      'OTP Sent',
      `A new 6-digit OTP has been sent to ${route.params?.email ?? 'your email'}.`,
    );
  };

  const handleVerify = () => {
    const code = digits.join('');
    if (code.length < OTP_LENGTH) {
      showModal(
        'Incomplete OTP',
        'Please enter all 6 digits of the OTP code.',
      );
      return;
    }

    const resolvedName = route.params?.userName || 'John Doe';
    const resolvedEmail = route.params?.email || 'johndoe@gmail.com';
    setUserInfo(resolvedName, resolvedEmail);

    navigation.reset({
      index: 0,
      routes: [
        {
          name: 'Dashboard',
          params: {
            email: resolvedEmail,
            userName: resolvedName,
          },
        },
      ],
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View
        style={[
          styles.topSection,
          { paddingTop: Math.max(insets.top + 12, 28) },
        ]}>
        <BackButton onPress={() => navigation.goBack()} />

        <Text style={styles.title}>Verification</Text>
        <Text style={styles.subtitle}>We need to verify your email</Text>

        <Text style={styles.description}>
          To verify your account, enter the 6 digit OTP{'\n'}code that we sent
          to your email.
        </Text>

        <View style={styles.otpRow}>
          {digits.map((digit, index) => {
            const isFocused =
              activeIndex === index ||
              (activeIndex === -1 && index === OTP_LENGTH - 1);
            return (
              <View
                key={`otp-box-${index}`}
                style={[
                  styles.otpCircle,
                  isFocused && styles.otpCircleActive,
                ]}>
                <Text style={styles.otpDigit}>{digit}</Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.timer}>{formattedTime}</Text>

        <Pressable
          onPress={handleVerify}
          style={({ pressed }) => [
            styles.verifyButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Verify">
          <Text style={styles.verifyButtonText}>Verify</Text>
        </Pressable>

        <View style={styles.resendRow}>
          <Text style={styles.resendPrompt}>Didn’t receive the OTP code? </Text>
          <Pressable
            onPress={handleResend}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Resend OTP">
            <Text style={styles.resendLink}>Resend OTP</Text>
          </Pressable>
        </View>
      </View>

      <View
        style={[
          styles.keypadContainer,
          { paddingBottom: Math.max(insets.bottom + 8, 16) },
        ]}>
        {KEYPAD_ROWS.map((row, rowIdx) => (
          <View key={`row-${rowIdx}`} style={styles.keypadRow}>
            {row.map((item, colIdx) => {
              if (item.type === 'empty') {
                return <View key={`empty-${colIdx}`} style={styles.keySpacer} />;
              }
              if (item.type === 'backspace') {
                return (
                  <Pressable
                    key="backspace"
                    onPress={handleBackspace}
                    style={({ pressed }) => [
                      styles.backspaceButton,
                      pressed && styles.keyPressed,
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel="Backspace">
                    <View style={styles.backspaceIcon}>
                      <View style={styles.backspaceTip} />
                      <View style={styles.backspaceBody}>
                        <Text style={styles.backspaceX}>×</Text>
                      </View>
                    </View>
                  </Pressable>
                );
              }

              return (
                <Pressable
                  key={`digit-${item.digit}`}
                  onPress={() => handleDigitPress(item.digit)}
                  style={({ pressed }) => [
                    styles.keyButton,
                    pressed && styles.keyPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={`Digit ${item.digit}`}>
                  <Text style={styles.keyDigit}>{item.digit}</Text>
                  {item.letters ? (
                    <Text style={styles.keyLetters}>{item.letters}</Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ))}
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
  topSection: {
    paddingHorizontal: 24,
  },
  title: {
    marginTop: 8,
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
  description: {
    marginTop: 22,
    fontSize: 14,
    lineHeight: 20,
    color: '#666B66',
    textAlign: 'center',
  },
  otpRow: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  otpCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.3,
    borderColor: '#E2E5E2',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  otpCircleActive: {
    borderColor: '#116B22',
    borderWidth: 1.6,
  },
  otpDigit: {
    fontSize: 18,
    fontWeight: '600',
    color: '#181818',
  },
  timer: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '700',
    color: '#116B22',
    textAlign: 'center',
  },
  verifyButton: {
    marginTop: 18,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  resendRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendPrompt: {
    fontSize: 13,
    color: '#666B66',
  },
  resendLink: {
    fontSize: 13,
    fontWeight: '600',
    color: '#116B22',
    textDecorationLine: 'underline',
  },
  keypadContainer: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingTop: 10,
    gap: 8,
  },
  keypadRow: {
    flexDirection: 'row',
    gap: 8,
  },
  keyButton: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 1,
  },
  keyPressed: {
    backgroundColor: '#E5E8EB',
  },
  keyDigit: {
    fontSize: 20,
    fontWeight: '500',
    color: '#181818',
    lineHeight: 22,
  },
  keyLetters: {
    fontSize: 9,
    fontWeight: '600',
    color: '#555555',
    letterSpacing: 1.5,
  },
  keySpacer: {
    flex: 1,
    height: 48,
  },
  backspaceButton: {
    flex: 1,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  backspaceIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backspaceTip: {
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderRightWidth: 7,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: '#181818',
  },
  backspaceBody: {
    width: 17,
    height: 16,
    backgroundColor: '#181818',
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backspaceX: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 14,
  },
});

export default OtpVerificationScreen;
