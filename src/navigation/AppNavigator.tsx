import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ShopProvider } from '../context/ShopContext';
import Splashscreen from '../screens/SplashScreen/Splashscreen';
import OnboardingScreen from '../screens/OnboardingScreen/OnboardingScreen';
import RegisterScreen from '../screens/RegisterScreen/RegisterScreen';
import LoginScreen from '../screens/LoginScreen/LoginScreen';
import OtpVerificationScreen from '../screens/OtpVerificationScreen/OtpVerificationScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreens/ForgotPasswordScreen';
import CheckMailboxScreen from '../screens/ForgotPasswordScreens/CheckMailboxScreen';
import CreateNewPasswordScreen from '../screens/ForgotPasswordScreens/CreateNewPasswordScreen';
import ResetPasswordSuccessScreen from '../screens/ForgotPasswordScreens/ResetPasswordSuccessScreen';
import DashboardScreen from '../screens/DashboardScreen/DashboardScreen';
import VerticalHomeScreen from '../screens/VerticalHomeScreen/VerticalHomeScreen';
import CategoryProductsScreen from '../screens/CategoryProductsScreen/CategoryProductsScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen/ProductDetailsScreen';
import CheckoutScreen from '../screens/CheckoutScreen/CheckoutScreen';
import PaymentSuccessScreen from '../screens/PaymentSuccessScreen/PaymentSuccessScreen';
import OrderDetailsScreen from '../screens/OrderDetailsScreen/OrderDetailsScreen';
import EditProfileScreen from '../screens/EditProfileScreen/EditProfileScreen';
import ComingSoonScreen from '../screens/ComingSoonScreen/ComingSoonScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <ShopProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={Splashscreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen
            name="OtpVerification"
            component={OtpVerificationScreen}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPasswordScreen}
          />
          <Stack.Screen name="CheckMailbox" component={CheckMailboxScreen} />
          <Stack.Screen
            name="CreateNewPassword"
            component={CreateNewPasswordScreen}
          />
          <Stack.Screen
            name="ResetPasswordSuccess"
            component={ResetPasswordSuccessScreen}
          />
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="VerticalHome" component={VerticalHomeScreen} />
          <Stack.Screen
            name="CategoryProducts"
            component={CategoryProductsScreen}
          />
          <Stack.Screen
            name="ProductDetails"
            component={ProductDetailsScreen}
          />
          <Stack.Screen name="Checkout" component={CheckoutScreen} />
          <Stack.Screen
            name="PaymentSuccess"
            component={PaymentSuccessScreen}
          />
          <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="ComingSoon" component={ComingSoonScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ShopProvider>
  );
}

export default AppNavigator;
