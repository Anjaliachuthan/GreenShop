import React, { createContext, useContext, useMemo, useState } from 'react';
import InfoModal from '../components/InfoModal';
import {
  CATALOG_PRODUCTS,
  CatalogProduct,
} from '../screens/CatalogData/catalogData';

export type OrderStatus = 'delivering' | 'completed';

export type OrderLineItem = {
  productId: string;
  quantity: number;
};

export type OrderRecord = {
  id: string;
  invoice: string;
  status: OrderStatus;
  itemCount: number;
  summary: string;
  items: OrderLineItem[];
  subTotal: number;
  discountAmount: number;
  fee: number;
  total: string;
  date: string;
  time: string;
  driverName: string;
  address: string;
  paymentMethod: string;
};

export type DeliveryAddress = {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  addressLine: string;
};

export type OfferCoupon = {
  id: string;
  code: string;
  title: string;
  validUntil: string;
  discountPercent: number;
  maxDiscount: number;
};

export type PaymentMethodOption = {
  id: string;
  label: string;
  displayName: string;
  iconType: 'cash' | 'bank' | 'card';
};

type ShopContextValue = {
  userName: string;
  userEmail: string;
  userPhone: string;
  setUserInfo: (userName: string, userEmail: string, userPhone?: string) => void;
  favorites: Record<string, boolean>;
  toggleFavorite: (productId: string) => void;
  cart: Record<string, number>;
  selectedCartIds: Record<string, boolean>;
  toggleCartSelect: (productId: string) => void;
  addToCart: (item: CatalogProduct, quantity?: number) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeCartItem: (productId: string) => void;
  totalCartItems: number;
  addresses: DeliveryAddress[];
  selectedAddressId: string;
  selectAddress: (id: string) => void;
  addAddress: (address: Omit<DeliveryAddress, 'id'>) => void;
  updateAddress: (address: DeliveryAddress) => void;
  offers: OfferCoupon[];
  selectedOfferId: string | null;
  selectOffer: (id: string | null) => void;
  paymentMethods: PaymentMethodOption[];
  selectedPaymentId: string;
  selectPaymentMethod: (id: string) => void;
  addPaymentMethod: (label: string) => void;
  orders: OrderRecord[];
  updateOrderAddress: (orderId: string, addressText: string) => void;
  placeCheckoutOrder: (
    itemIds: string[],
    finalTotal: number,
    addressText: string,
    paymentLabel: string,
    subTotal?: number,
    discountAmount?: number,
  ) => void;
  showModal: (title: string, message: string) => void;
};

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

const DEFAULT_FAVORITES: Record<string, boolean> = (() => {
  const initial: Record<string, boolean> = {};
  CATALOG_PRODUCTS.forEach(item => {
    if (item.defaultFavorite) {
      initial[item.id] = true;
    }
  });
  return initial;
})();

const INITIAL_ADDRESSES: DeliveryAddress[] = [
  {
    id: 'addr-1',
    label: 'House',
    recipient: 'John Doe',
    phone: '+974 1234 5678',
    addressLine: 'Bldg 424, Al Matar St, Al Thumama, Doha, Qatar',
  },
  {
    id: 'addr-2',
    label: 'Office',
    recipient: 'John Doe',
    phone: '+974 1234 5678',
    addressLine: 'Tower 12, West Bay, Doha, Qatar',
  },
  {
    id: 'addr-3',
    label: 'Villa',
    recipient: 'John Doe',
    phone: '+974 1234 5678',
    addressLine: 'Street 18, Al Waab, Doha, Qatar',
  },
];

const INITIAL_OFFERS: OfferCoupon[] = [
  {
    id: 'offer-1',
    code: 'weekendsale25',
    title: 'Discount 25% up to QAR 40.00',
    validUntil: 'Valid until 26 August 2025 | 12:00 AM',
    discountPercent: 25,
    maxDiscount: 40,
  },
  {
    id: 'offer-2',
    code: 'GREEN15',
    title: 'Discount 15% up to QAR 25.00',
    validUntil: 'Valid until 30 September 2025 | 12:00 AM',
    discountPercent: 15,
    maxDiscount: 25,
  },
  {
    id: 'offer-3',
    code: 'FRESH10',
    title: 'Discount 10% up to QAR 15.00',
    validUntil: 'Valid until 15 October 2025 | 12:00 AM',
    discountPercent: 10,
    maxDiscount: 15,
  },
];

const INITIAL_PAYMENTS: PaymentMethodOption[] = [
  { id: 'pay-cash', label: 'CASH', displayName: 'Cash', iconType: 'cash' },
  {
    id: 'pay-bank',
    label: 'BANK TRANSFER',
    displayName: 'Bank Transfer',
    iconType: 'bank',
  },
  {
    id: 'pay-debit',
    label: 'DEBIT CARD',
    displayName: 'Debit Card',
    iconType: 'card',
  },
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'GS-1044',
    invoice: 'INV/MDG/0934582',
    status: 'delivering',
    itemCount: 3,
    summary: 'Echeveria indoor..., Juice smoothie Pin..., Cheese Burger Wh...',
    items: [
      { productId: 'plant-1', quantity: 1 },
      { productId: 'grocery-1', quantity: 2 },
      { productId: 'rest-2', quantity: 1 },
    ],
    subTotal: 305.68,
    discountAmount: 40,
    fee: 0,
    total: 'QAR 265.68',
    date: '05/07/2025',
    time: '11:07AM',
    driverName: 'Kareem Malik',
    address: 'Bldg 424, Al Matar St, Al Thumama, Doha, Qatar',
    paymentMethod: 'BANK TRANSFER',
  },
  {
    id: 'GS-1043',
    invoice: 'INV/MDG/0934581',
    status: 'completed',
    itemCount: 3,
    summary: 'Sausage Pizza, Cavendish Banan...',
    items: [
      { productId: 'rest-1', quantity: 1 },
      { productId: 'grocery-3', quantity: 2 },
    ],
    subTotal: 235.51,
    discountAmount: 25,
    fee: 0,
    total: 'QAR 210.51',
    date: '30/07/2025',
    time: '11:07AM',
    driverName: 'Kareem Malik',
    address: 'Bldg 424, Al Matar St, Al Thumama, Doha, Qatar',
    paymentMethod: 'DEBIT CARD',
  },
  {
    id: 'GS-1042',
    invoice: 'INV/MDG/0934580',
    status: 'completed',
    itemCount: 3,
    summary: 'Wrench Set tool, Rivet Gun',
    items: [
      { productId: 'hw-1', quantity: 1 },
      { productId: 'hw-2', quantity: 2 },
    ],
    subTotal: 235.51,
    discountAmount: 0,
    fee: 0,
    total: 'QAR 235.51',
    date: '30/07/2025',
    time: '11:07AM',
    driverName: 'Kareem Malik',
    address: 'Bldg 424, Al Matar St, Al Thumama, Doha, Qatar',
    paymentMethod: 'CASH',
  },
];

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState('John Doe');
  const [userEmail, setUserEmail] = useState('johndoe@gmail.com');
  const [userPhone, setUserPhone] = useState('');
  const [favorites, setFavorites] =
    useState<Record<string, boolean>>(DEFAULT_FAVORITES);
  const [cart, setCart] = useState<Record<string, number>>({
    'plant-1': 1,
    'grocery-1': 2,
    'rest-2': 1,
  });
  const [selectedCartIds, setSelectedCartIds] = useState<
    Record<string, boolean>
  >({
    'plant-1': false,
    'grocery-1': true,
    'rest-2': true,
  });

  const [addresses, setAddresses] =
    useState<DeliveryAddress[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState('addr-1');

  const [offers] = useState<OfferCoupon[]>(INITIAL_OFFERS);
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(
    'offer-1',
  );

  const [paymentMethods, setPaymentMethods] =
    useState<PaymentMethodOption[]>(INITIAL_PAYMENTS);
  const [selectedPaymentId, setSelectedPaymentId] = useState('pay-bank');

  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [modalState, setModalState] = useState<{
    visible: boolean;
    title: string;
    message: string;
  }>({ visible: false, title: '', message: '' });

  const showModal = (title: string, message: string) => {
    setModalState({ visible: true, title, message });
  };

  const setUserInfo = (
    nextName: string,
    nextEmail: string,
    nextPhone?: string,
  ) => {
    if (nextName.trim()) {
      setUserName(nextName.trim());
    }
    if (nextEmail.trim()) {
      setUserEmail(nextEmail.trim());
    }
    if (typeof nextPhone === 'string') {
      setUserPhone(nextPhone.trim());
    }
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => ({ ...prev, [productId]: !prev[productId] }));
  };

  const toggleCartSelect = (productId: string) => {
    setSelectedCartIds(prev => ({ ...prev, [productId]: !prev[productId] }));
  };

  const addToCart = (item: CatalogProduct, quantity = 1) => {
    setCart(prev => ({ ...prev, [item.id]: (prev[item.id] || 0) + quantity }));
    setSelectedCartIds(prev => ({ ...prev, [item.id]: true }));
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart(prev => {
      const next = Math.max(0, (prev[productId] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: next };
    });
  };

  const removeCartItem = (productId: string) => {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
    setSelectedCartIds(prev => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const totalCartItems = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const addAddress = (address: Omit<DeliveryAddress, 'id'>) => {
    const newId = `addr-${Date.now()}`;
    setAddresses(prev => [...prev, { ...address, id: newId }]);
    setSelectedAddressId(newId);
  };

  const updateAddress = (updated: DeliveryAddress) => {
    setAddresses(prev =>
      prev.map(addr => (addr.id === updated.id ? updated : addr)),
    );
  };

  const addPaymentMethod = (label: string) => {
    const clean = label.trim();
    if (!clean) {
      return;
    }
    const newId = `pay-${Date.now()}`;
    setPaymentMethods(prev => [
      ...prev,
      {
        id: newId,
        label: clean.toUpperCase(),
        displayName: clean,
        iconType: 'card',
      },
    ]);
    setSelectedPaymentId(newId);
  };

  const updateOrderAddress = (orderId: string, addressText: string) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, address: addressText } : order,
      ),
    );
  };

  const placeCheckoutOrder = (
    itemIds: string[],
    finalTotal: number,
    addressText: string,
    paymentLabel: string,
    subTotal = finalTotal,
    discountAmount = 0,
  ) => {
    const items = CATALOG_PRODUCTS.filter(p => itemIds.includes(p.id));
    const lineItems: OrderLineItem[] = items.map(item => ({
      productId: item.id,
      quantity: cart[item.id] || 1,
    }));
    const totalQty = lineItems.reduce((sum, l) => sum + l.quantity, 0);
    const summary = items
      .map(item => `${item.name} × ${cart[item.id] || 1}`)
      .join(', ');

    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();

    setOrders(prev => [
      {
        id: `GS-${1045 + prev.length}`,
        invoice: `INV/MDG/0934${583 + prev.length}`,
        status: 'delivering',
        itemCount: totalQty,
        summary,
        items: lineItems,
        subTotal,
        discountAmount,
        fee: 0,
        total: `QAR ${finalTotal.toFixed(2)}`,
        date: `${dd}/${mm}/${yyyy}`,
        time: '11:07AM',
        driverName: 'Kareem Malik',
        address: addressText,
        paymentMethod: paymentLabel.toUpperCase(),
      },
      ...prev,
    ]);

    setCart(prev => {
      const copy = { ...prev };
      itemIds.forEach(id => delete copy[id]);
      return copy;
    });
    setSelectedCartIds(prev => {
      const copy = { ...prev };
      itemIds.forEach(id => delete copy[id]);
      return copy;
    });
  };

  const value = useMemo(
    () => ({
      userName,
      userEmail,
      userPhone,
      setUserInfo,
      favorites,
      toggleFavorite,
      cart,
      selectedCartIds,
      toggleCartSelect,
      addToCart,
      updateCartQty,
      removeCartItem,
      totalCartItems,
      addresses,
      selectedAddressId,
      selectAddress: setSelectedAddressId,
      addAddress,
      updateAddress,
      offers,
      selectedOfferId,
      selectOffer: setSelectedOfferId,
      paymentMethods,
      selectedPaymentId,
      selectPaymentMethod: setSelectedPaymentId,
      addPaymentMethod,
      orders,
      updateOrderAddress,
      placeCheckoutOrder,
      showModal,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      userName,
      userEmail,
      userPhone,
      favorites,
      cart,
      selectedCartIds,
      totalCartItems,
      addresses,
      selectedAddressId,
      offers,
      selectedOfferId,
      paymentMethods,
      selectedPaymentId,
      orders,
    ],
  );

  return (
    <ShopContext.Provider value={value}>
      {children}
      <InfoModal
        visible={modalState.visible}
        title={modalState.title}
        message={modalState.message}
        onClose={() => setModalState(prev => ({ ...prev, visible: false }))}
      />
    </ShopContext.Provider>
  );
}

const FALLBACK_VALUE: ShopContextValue = {
  userName: 'John Doe',
  userEmail: 'johndoe@gmail.com',
  userPhone: '',
  setUserInfo: () => {},
  favorites: DEFAULT_FAVORITES,
  toggleFavorite: () => {},
  cart: {},
  selectedCartIds: {},
  toggleCartSelect: () => {},
  addToCart: () => {},
  updateCartQty: () => {},
  removeCartItem: () => {},
  totalCartItems: 0,
  addresses: INITIAL_ADDRESSES,
  selectedAddressId: 'addr-1',
  selectAddress: () => {},
  addAddress: () => {},
  updateAddress: () => {},
  offers: INITIAL_OFFERS,
  selectedOfferId: 'offer-1',
  selectOffer: () => {},
  paymentMethods: INITIAL_PAYMENTS,
  selectedPaymentId: 'pay-bank',
  selectPaymentMethod: () => {},
  addPaymentMethod: () => {},
  orders: INITIAL_ORDERS,
  updateOrderAddress: () => {},
  placeCheckoutOrder: () => {},
  showModal: () => {},
};

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  return ctx ?? FALLBACK_VALUE;
}
