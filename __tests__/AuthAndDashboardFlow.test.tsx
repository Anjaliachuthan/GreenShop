/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ShopProvider } from '../src/context/ShopContext';
import RegisterScreen from '../src/screens/RegisterScreen/RegisterScreen';
import LoginScreen from '../src/screens/LoginScreen/LoginScreen';
import OtpVerificationScreen from '../src/screens/OtpVerificationScreen/OtpVerificationScreen';
import ForgotPasswordScreen from '../src/screens/ForgotPasswordScreens/ForgotPasswordScreen';
import CheckMailboxScreen from '../src/screens/ForgotPasswordScreens/CheckMailboxScreen';
import CreateNewPasswordScreen from '../src/screens/ForgotPasswordScreens/CreateNewPasswordScreen';
import ResetPasswordSuccessScreen from '../src/screens/ForgotPasswordScreens/ResetPasswordSuccessScreen';
import DashboardScreen from '../src/screens/DashboardScreen/DashboardScreen';
import VerticalHomeScreen from '../src/screens/VerticalHomeScreen/VerticalHomeScreen';
import CategoryProductsScreen from '../src/screens/CategoryProductsScreen/CategoryProductsScreen';
import FavoriteScreen from '../src/screens/FavoriteScreen/FavoriteScreen';
import CartScreen from '../src/screens/CartScreen/CartScreen';
import OrdersScreen from '../src/screens/OrdersScreen/OrdersScreen';
import CheckoutScreen from '../src/screens/CheckoutScreen/CheckoutScreen';
import PaymentSuccessScreen from '../src/screens/PaymentSuccessScreen/PaymentSuccessScreen';
import ProductDetailsScreen from '../src/screens/ProductDetailsScreen/ProductDetailsScreen';
import OrderDetailsScreen from '../src/screens/OrderDetailsScreen/OrderDetailsScreen';
import ProfileScreen from '../src/screens/ProfileScreen/ProfileScreen';
import EditProfileScreen from '../src/screens/EditProfileScreen/EditProfileScreen';
import ComingSoonScreen from '../src/screens/ComingSoonScreen/ComingSoonScreen';
import { VerticalKey } from '../src/screens/CatalogData/catalogData';

const mockNavigate = jest.fn();
const mockReset = jest.fn();
const mockReplace = jest.fn();
const mockGoBack = jest.fn();
let mockRouteParams: Record<string, unknown> = {
  email: 'johndoe@gmail.com',
  userName: 'John Doe',
};

jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native');
  return {
    ...actual,
    useNavigation: () => ({
      navigate: mockNavigate,
      reset: mockReset,
      replace: mockReplace,
      goBack: mockGoBack,
    }),
    useRoute: () => ({
      params: mockRouteParams,
    }),
  };
});

const INITIAL_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 44, left: 0, right: 0, bottom: 34 },
};

function wrap(node: React.ReactElement) {
  return (
    <SafeAreaProvider initialMetrics={INITIAL_METRICS}>
      <ShopProvider>{node}</ShopProvider>
    </SafeAreaProvider>
  );
}

describe('Auth, OTP, Forgot Password, Dashboard, and Vertical Flows', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    mockReset.mockClear();
    mockGoBack.mockClear();
    mockRouteParams = {
      email: 'johndoe@gmail.com',
      userName: 'John Doe',
    };
  });

  test('LoginScreen includes Forgot Password? button that navigates to ForgotPassword', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(wrap(<LoginScreen />));
    });

    const forgotBtn = renderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Forgot Password' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      forgotBtn.props.onPress();
    });
    expect(mockNavigate).toHaveBeenCalledWith('ForgotPassword');

    await ReactTestRenderer.act(async () => {
      renderer!.unmount();
    });
  });

  test('Dashboard category cards navigate to their VerticalHome screens', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(wrap(<DashboardScreen />));
    });

    const categories: { label: string; vertical: VerticalKey }[] = [
      { label: 'Green Shop Garden', vertical: 'garden' },
      { label: 'Green Shop Grocery', vertical: 'grocery' },
      { label: 'Green Shop Restaurant', vertical: 'restaurant' },
      { label: 'Green Shop Hardware', vertical: 'hardware' },
    ];

    for (const cat of categories) {
      const card = renderer!.root.find(
        node =>
          node.props?.accessibilityLabel === cat.label &&
          typeof node.props?.onPress === 'function',
      );
      await ReactTestRenderer.act(async () => {
        card.props.onPress();
      });
      expect(mockNavigate).toHaveBeenCalledWith('VerticalHome', {
        vertical: cat.vertical,
      });
    }

    await ReactTestRenderer.act(async () => {
      renderer!.unmount();
    });
  });

  test('VerticalHome and CategoryProducts render with bottom tabs and sub-navigation', async () => {
    const verticals: {
      vertical: VerticalKey;
      subLabel: string;
      subId: string;
      title: string;
    }[] = [
      {
        vertical: 'garden',
        subLabel: 'Indoor',
        subId: 'indoor',
        title: 'Indoor Plants',
      },
      {
        vertical: 'grocery',
        subLabel: 'Vegetables',
        subId: 'vegetables',
        title: 'Vegetables',
      },
      {
        vertical: 'restaurant',
        subLabel: 'Fast Foods',
        subId: 'fast-foods',
        title: 'Fast Foods',
      },
      {
        vertical: 'hardware',
        subLabel: 'Power',
        subId: 'power',
        title: 'Tools',
      },
    ];

    for (const v of verticals) {
      mockRouteParams = { vertical: v.vertical };
      let verticalRenderer: ReactTestRenderer.ReactTestRenderer;
      await ReactTestRenderer.act(async () => {
        verticalRenderer = ReactTestRenderer.create(
          wrap(<VerticalHomeScreen />),
        );
      });

      const subBtn = verticalRenderer!.root.find(
        node =>
          node.props?.accessibilityLabel === v.subLabel &&
          typeof node.props?.onPress === 'function',
      );
      await ReactTestRenderer.act(async () => {
        subBtn.props.onPress();
      });
      expect(mockNavigate).toHaveBeenCalledWith('CategoryProducts', {
        vertical: v.vertical,
        subCategoryId: v.subId,
        title: v.title,
      });

      for (const tabLabel of [
        'Home',
        'Favorite',
        'My Cart',
        'Orders',
        'Profile',
      ]) {
        const tabBtn = verticalRenderer!.root.find(
          node =>
            node.props?.accessibilityLabel === tabLabel &&
            typeof node.props?.onPress === 'function',
        );
        expect(tabBtn).toBeTruthy();
      }

      await ReactTestRenderer.act(async () => {
        verticalRenderer!.unmount();
      });

      mockRouteParams = {
        vertical: v.vertical,
        subCategoryId: v.subId,
        title: v.title,
      };
      let categoryRenderer: ReactTestRenderer.ReactTestRenderer;
      await ReactTestRenderer.act(async () => {
        categoryRenderer = ReactTestRenderer.create(
          wrap(<CategoryProductsScreen />),
        );
      });
      expect(JSON.stringify(categoryRenderer!.toJSON())).toContain(v.title);
      await ReactTestRenderer.act(async () => {
        categoryRenderer!.unmount();
      });
    }
  });

  test('Register, OTP, and Forgot Password screens render cleanly', async () => {
    jest.useFakeTimers();
    const screens = [
      <RegisterScreen />,
      <OtpVerificationScreen />,
      <ForgotPasswordScreen />,
      <CheckMailboxScreen />,
      <CreateNewPasswordScreen />,
      <ResetPasswordSuccessScreen />,
    ];

    for (const screen of screens) {
      let renderer: ReactTestRenderer.ReactTestRenderer;
      await ReactTestRenderer.act(async () => {
        renderer = ReactTestRenderer.create(wrap(screen));
      });
      expect(renderer!.toJSON()).toBeTruthy();
      await ReactTestRenderer.act(async () => {
        renderer!.unmount();
      });
    }
    jest.useRealTimers();
  });

  test('Favorite, Cart, Orders, Checkout, PaymentSuccess, and ProductDetails render cleanly', async () => {
    const mockOnCheckout = jest.fn();

    mockRouteParams = { productId: 'hw-3' };
    let detailsRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      detailsRenderer = ReactTestRenderer.create(wrap(<ProductDetailsScreen />));
    });
    expect(JSON.stringify(detailsRenderer!.toJSON())).toContain(
      'Cordless Screwdriver',
    );
    const addToCartBtn = detailsRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Add to Cart' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      addToCartBtn.props.onPress();
    });
    expect(JSON.stringify(detailsRenderer!.toJSON())).toContain(
      'Added to Cart',
    );
    const okBtn = detailsRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'OK' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      okBtn.props.onPress();
    });
    await ReactTestRenderer.act(async () => {
      detailsRenderer!.unmount();
    });

    // Food variant shows calories & prep time and full Title Case name
    mockRouteParams = { productId: 'rest-2' };
    let foodDetailsRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      foodDetailsRenderer = ReactTestRenderer.create(
        wrap(<ProductDetailsScreen />),
      );
    });
    const foodJson = JSON.stringify(foodDetailsRenderer!.toJSON());
    expect(foodJson).toContain('Cheese Burger Whopper');
    expect(foodJson).toContain('150 Kcal');
    expect(foodJson).toContain('5-10 Min');
    await ReactTestRenderer.act(async () => {
      foodDetailsRenderer!.unmount();
    });

    // Plant variant shows care indicators & size selector and full Title Case name
    mockRouteParams = { productId: 'plant-1' };
    let plantDetailsRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      plantDetailsRenderer = ReactTestRenderer.create(
        wrap(<ProductDetailsScreen />),
      );
    });
    const plantJson = JSON.stringify(plantDetailsRenderer!.toJSON());
    expect(plantJson).toContain('Echeveria Indoor Plant');
    expect(plantJson).toContain('Little sun');
    expect(plantJson).toContain('Daily Water');
    expect(plantJson).toContain('Low Wind');
    expect(plantJson).toContain('Size');
    await ReactTestRenderer.act(async () => {
      plantDetailsRenderer!.unmount();
    });

    let favRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      favRenderer = ReactTestRenderer.create(wrap(<FavoriteScreen />));
    });
    expect(JSON.stringify(favRenderer!.toJSON())).toContain('Favorite');
    await ReactTestRenderer.act(async () => {
      favRenderer!.unmount();
    });

    let cartRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      cartRenderer = ReactTestRenderer.create(
        wrap(<CartScreen onCheckout={mockOnCheckout} />),
      );
    });
    const checkoutBtn = cartRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Checkout' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      checkoutBtn.props.onPress();
    });
    expect(mockOnCheckout).toHaveBeenCalled();
    await ReactTestRenderer.act(async () => {
      cartRenderer!.unmount();
    });

    let ordersRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      ordersRenderer = ReactTestRenderer.create(wrap(<OrdersScreen />));
    });
    expect(JSON.stringify(ordersRenderer!.toJSON())).toContain(
      'Order is being delivered',
    );
    await ReactTestRenderer.act(async () => {
      ordersRenderer!.unmount();
    });

    mockRouteParams = { itemIds: ['grocery-1', 'rest-2'] };
    let checkoutRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      checkoutRenderer = ReactTestRenderer.create(wrap(<CheckoutScreen />));
    });
    const payBtn = checkoutRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Place Order' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      payBtn.props.onPress();
    });
    expect(mockReplace).toHaveBeenCalledWith('PaymentSuccess');
    await ReactTestRenderer.act(async () => {
      checkoutRenderer!.unmount();
    });

    let successRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      successRenderer = ReactTestRenderer.create(
        wrap(<PaymentSuccessScreen />),
      );
    });
    expect(JSON.stringify(successRenderer!.toJSON())).toContain(
      'Payment Success',
    );
    await ReactTestRenderer.act(async () => {
      successRenderer!.unmount();
    });
  });

  test('Orders click opens OrderDetails and Profile routes EditProfile, ComingSoon, and Logout modal', async () => {
    const mockSelectOrder = jest.fn();
    let ordersRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      ordersRenderer = ReactTestRenderer.create(
        wrap(<OrdersScreen onSelectOrder={mockSelectOrder} />),
      );
    });
    const orderCard = ordersRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Open order GS-1044' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      orderCard.props.onPress();
    });
    expect(mockSelectOrder).toHaveBeenCalledWith('GS-1044');
    await ReactTestRenderer.act(async () => {
      ordersRenderer!.unmount();
    });

    mockRouteParams = { orderId: 'GS-1044' };
    let orderDetailRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      orderDetailRenderer = ReactTestRenderer.create(
        wrap(<OrderDetailsScreen />),
      );
    });
    const orderDetailJson = JSON.stringify(orderDetailRenderer!.toJSON());
    expect(orderDetailJson).toContain('Detail Order');
    expect(orderDetailJson).toContain('Kareem Malik');
    await ReactTestRenderer.act(async () => {
      orderDetailRenderer!.unmount();
    });

    const mockEditProfile = jest.fn();
    const mockComingSoon = jest.fn();
    const mockConfirmLogout = jest.fn();

    let profileRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      profileRenderer = ReactTestRenderer.create(
        wrap(
          <ProfileScreen
            onEditProfile={mockEditProfile}
            onComingSoon={mockComingSoon}
            onConfirmLogout={mockConfirmLogout}
          />,
        ),
      );
    });

    const editBtn = profileRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Edit Profile' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      editBtn.props.onPress();
    });
    expect(mockEditProfile).toHaveBeenCalled();

    const settingsBtn = profileRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Settings' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      settingsBtn.props.onPress();
    });
    expect(mockComingSoon).toHaveBeenCalledWith('Settings');

    const logoutBtn = profileRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Logout' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      logoutBtn.props.onPress();
    });
    const confirmLogoutBtn = profileRenderer!.root.find(
      node =>
        node.props?.accessibilityLabel === 'Confirm Logout' &&
        typeof node.props?.onPress === 'function',
    );
    await ReactTestRenderer.act(async () => {
      confirmLogoutBtn.props.onPress();
    });
    expect(mockConfirmLogout).toHaveBeenCalled();
    await ReactTestRenderer.act(async () => {
      profileRenderer!.unmount();
    });

    let editRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      editRenderer = ReactTestRenderer.create(wrap(<EditProfileScreen />));
    });
    expect(JSON.stringify(editRenderer!.toJSON())).toContain('Save Changes');
    await ReactTestRenderer.act(async () => {
      editRenderer!.unmount();
    });

    mockRouteParams = { title: 'Settings' };
    let soonRenderer: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(async () => {
      soonRenderer = ReactTestRenderer.create(wrap(<ComingSoonScreen />));
    });
    expect(JSON.stringify(soonRenderer!.toJSON())).toContain('Coming Soon');
    await ReactTestRenderer.act(async () => {
      soonRenderer!.unmount();
    });
  });
});
