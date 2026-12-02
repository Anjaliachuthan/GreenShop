import { BottomTabKey } from '../components/BottomTabBar';
import { VerticalKey } from '../screens/CatalogData/catalogData';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Register: undefined;
  Login: undefined;
  OtpVerification: { email?: string; userName?: string } | undefined;
  ForgotPassword: undefined;
  CheckMailbox: { email: string };
  CreateNewPassword: { email: string };
  ResetPasswordSuccess: undefined;
  Dashboard:
    | { userName?: string; email?: string; initialTab?: BottomTabKey }
    | undefined;
  VerticalHome: { vertical: VerticalKey };
  CategoryProducts: {
    vertical: VerticalKey;
    subCategoryId?: string;
    title?: string;
  };
  ProductDetails: { productId: string };
  Checkout: { itemIds: string[] } | undefined;
  PaymentSuccess: undefined;
  OrderDetails: { orderId: string };
  EditProfile: undefined;
  ComingSoon: { title: string };
};
