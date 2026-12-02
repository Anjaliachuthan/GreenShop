import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import BackButton from '../../components/BackButton';
import { useShop } from '../../context/ShopContext';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'EditProfile'
>;

export function EditProfileScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { userName, userEmail, userPhone, setUserInfo, showModal } = useShop();

  const [fullName, setFullName] = useState(userName);
  const [email, setEmail] = useState(userEmail);
  const [phone, setPhone] = useState(userPhone);
  const [focusedField, setFocusedField] = useState<
    'name' | 'email' | 'phone' | null
  >('name');

  const handleSave = () => {
    if (!fullName.trim()) {
      showModal('Missing Name', 'Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      showModal('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setUserInfo(fullName.trim(), email.trim(), phone.trim());
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" />

      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top + 10, 26) },
        ]}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom + 20, 28) },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View>
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircle}>
                <View style={styles.avatarHead} />
                <View style={styles.avatarShoulders} />
              </View>
              <Pressable
                onPress={() =>
                  showModal('Profile Photo', 'Profile avatar updated.')
                }
                style={styles.editBadge}
                accessibilityRole="button"
                accessibilityLabel="Change profile photo">
                <Text style={styles.editBadgeIcon}>{'\u270E'}</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.form}>
            <View
              style={[
                styles.inputBox,
                focusedField === 'name' && styles.inputBoxFocused,
              ]}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="John Doe"
                placeholderTextColor="#7A7F7A"
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                style={styles.input}
              />
            </View>

            <View
              style={[
                styles.inputBox,
                focusedField === 'email' && styles.inputBoxFocused,
              ]}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="johndoe@gmail.com"
                placeholderTextColor="#7A7F7A"
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                style={styles.input}
              />
            </View>

            <View
              style={[
                styles.inputBox,
                focusedField === 'phone' && styles.inputBoxFocused,
              ]}>
              {phone ? <Text style={styles.inputLabel}>Phone Number</Text> : null}
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Phone Number"
                placeholderTextColor="#7A7F7A"
                keyboardType="phone-pad"
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
                style={styles.input}
              />
            </View>
          </View>
        </View>

        <View style={styles.footerButtons}>
          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Save Changes">
            <Text style={styles.saveText}>Save Changes</Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Cancel">
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#181818',
  },
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    justifyContent: 'space-between',
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 28,
  },
  avatarWrapper: {
    width: 92,
    height: 92,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircle: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#757875',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarHead: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginBottom: 4,
  },
  avatarShoulders: {
    width: 30,
    height: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: '#FFFFFF',
  },
  editBadge: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F56A00',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBadgeIcon: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  form: {
    gap: 16,
  },
  inputBox: {
    minHeight: 56,
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: '#E2E5E2',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  inputBoxFocused: {
    borderWidth: 1.5,
    borderColor: '#116B22',
  },
  inputLabel: {
    fontSize: 11,
    color: '#6B726B',
    marginBottom: 2,
  },
  input: {
    fontSize: 15,
    color: '#181818',
    paddingVertical: 0,
    margin: 0,
  },
  footerButtons: {
    marginTop: 32,
    gap: 12,
  },
  saveButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  cancelButton: {
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#D6D9D6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: '#181818',
    fontSize: 15,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.88,
  },
});

export default EditProfileScreen;
