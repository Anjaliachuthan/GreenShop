import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { InfoDialogCard } from '../../components/InfoModal';
import {
  DeliveryAddress,
  OfferCoupon,
  PaymentMethodOption,
} from '../../context/ShopContext';

function ModalHeader({
  title,
  onClose,
}: {
  title: string;
  onClose: () => void;
}) {
  return (
    <View style={styles.modalHeader}>
      <View style={styles.dragHandle} />
      <View style={styles.titleBar}>
        <Text style={styles.modalTitle}>{title}</Text>
        <Pressable
          onPress={onClose}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={`Close ${title}`}>
          <Text style={styles.closeX}>{'\u2715'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

function SelectedCircle({ selected }: { selected: boolean }) {
  if (!selected) {
    return null;
  }
  return (
    <View style={styles.checkCircle}>
      <View style={styles.checkMark} />
    </View>
  );
}

type AddressModalProps = {
  visible: boolean;
  addresses: DeliveryAddress[];
  selectedAddressId: string;
  onClose: () => void;
  onConfirm: (addressId: string) => void;
  onAddAddress: (address: Omit<DeliveryAddress, 'id'>) => void;
  onUpdateAddress: (address: DeliveryAddress) => void;
};

export function AddressBottomModal({
  visible,
  addresses,
  selectedAddressId,
  onClose,
  onConfirm,
  onAddAddress,
  onUpdateAddress,
}: AddressModalProps) {
  const [draftId, setDraftId] = useState(selectedAddressId);
  const [editingAddr, setEditingAddr] = useState<DeliveryAddress | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [labelText, setLabelText] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setDraftId(selectedAddressId);
      setEditingAddr(null);
      setAddingNew(false);
      setErrorMsg(null);
    }
  }, [visible, selectedAddressId]);

  const startEdit = (addr: DeliveryAddress) => {
    setAddingNew(false);
    setEditingAddr(addr);
    setLabelText(addr.label);
    setAddressLine(addr.addressLine);
  };

  const startAdd = () => {
    setEditingAddr(null);
    setAddingNew(true);
    setLabelText('');
    setAddressLine('');
  };

  const handleSaveInline = () => {
    if (!addressLine.trim()) {
      setErrorMsg('Please enter a delivery address.');
      return;
    }
    if (editingAddr) {
      onUpdateAddress({
        ...editingAddr,
        label: labelText.trim() || editingAddr.label,
        addressLine: addressLine.trim(),
      });
      setEditingAddr(null);
    } else if (addingNew) {
      onAddAddress({
        label: labelText.trim() || 'Home',
        recipient: 'John Doe',
        phone: '+974 1234 5678',
        addressLine: addressLine.trim(),
      });
      setAddingNew(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <ModalHeader title="Select Delivery Address" onClose={onClose} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sheetScroll}>
            {addresses.map(addr => {
              const isSelected = addr.id === draftId;
              return (
                <Pressable
                  key={addr.id}
                  onPress={() => setDraftId(addr.id)}
                  style={[styles.card, isSelected && styles.cardSelected]}>
                  <View style={styles.cardTopRow}>
                    <View style={styles.pinRow}>
                      <Text style={styles.greenPin}>{'\u2665'}</Text>
                      <Text
                        style={[
                          styles.cardTag,
                          isSelected && styles.cardTagActive,
                        ]}>
                        {isSelected
                          ? 'Current Delivery Address'
                          : 'Delivery Address'}
                      </Text>
                    </View>
                    <SelectedCircle selected={isSelected} />
                  </View>

                  <Text style={styles.addrMeta}>
                    {addr.label} | {addr.recipient} | {addr.phone}
                  </Text>
                  <Text style={styles.addrLine}>{addr.addressLine}</Text>

                  <Pressable
                    onPress={() => startEdit(addr)}
                    style={styles.editPill}
                    accessibilityRole="button"
                    accessibilityLabel={`Edit ${addr.label} address`}>
                    <Text style={styles.editPillText}>Edit Address</Text>
                  </Pressable>
                </Pressable>
              );
            })}

            {editingAddr || addingNew ? (
              <View style={styles.inlineForm}>
                <Text style={styles.inlineTitle}>
                  {editingAddr ? 'Edit Address' : 'New Delivery Address'}
                </Text>
                <TextInput
                  value={labelText}
                  onChangeText={setLabelText}
                  placeholder="Label (e.g. House, Office)"
                  placeholderTextColor="#8B8F8B"
                  style={styles.inlineInput}
                />
                <TextInput
                  value={addressLine}
                  onChangeText={setAddressLine}
                  placeholder="Street, Building, City"
                  placeholderTextColor="#8B8F8B"
                  style={styles.inlineInput}
                />
                <View style={styles.inlineActions}>
                  <Pressable
                    onPress={() => {
                      setEditingAddr(null);
                      setAddingNew(false);
                    }}
                    style={styles.inlineCancel}>
                    <Text style={styles.inlineCancelText}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    onPress={handleSaveInline}
                    style={styles.inlineSave}>
                    <Text style={styles.inlineSaveText}>Save</Text>
                  </Pressable>
                </View>
              </View>
            ) : null}

            <Pressable
              onPress={startAdd}
              style={styles.addRow}
              accessibilityRole="button"
              accessibilityLabel="Add Delivery Address">
              <View style={styles.plusCircle}>
                <Text style={styles.plusText}>+</Text>
              </View>
              <Text style={styles.addRowText}>Add Delivery Address</Text>
            </Pressable>
          </ScrollView>

          <Pressable
            onPress={() => onConfirm(draftId)}
            style={styles.confirmButton}
            accessibilityRole="button"
            accessibilityLabel="Confirm Delivery Address">
            <Text style={styles.confirmText}>Confirm Delivery Address</Text>
          </Pressable>
        </View>
        {errorMsg ? (
          <View style={styles.innerAlertOverlay}>
            <InfoDialogCard
              title="Missing Address"
              message={errorMsg}
              onClose={() => setErrorMsg(null)}
            />
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

type OfferModalProps = {
  visible: boolean;
  offers: OfferCoupon[];
  selectedOfferId: string | null;
  onClose: () => void;
  onApply: (offerId: string | null) => void;
};

export function OfferBottomModal({
  visible,
  offers,
  selectedOfferId,
  onClose,
  onApply,
}: OfferModalProps) {
  const [draftOfferId, setDraftOfferId] = useState<string | null>(
    selectedOfferId,
  );
  const [voucherQuery, setVoucherQuery] = useState('');

  useEffect(() => {
    if (visible) {
      setDraftOfferId(selectedOfferId);
      setVoucherQuery('');
    }
  }, [visible, selectedOfferId]);

  const filteredOffers = offers.filter(offer => {
    const q = voucherQuery.trim().toLowerCase();
    if (!q) {
      return true;
    }
    return (
      offer.code.toLowerCase().includes(q) ||
      offer.title.toLowerCase().includes(q)
    );
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <ModalHeader title="Use Offer" onClose={onClose} />

          <View style={styles.voucherInputBox}>
            <TextInput
              value={voucherQuery}
              onChangeText={setVoucherQuery}
              placeholder="Input code voucher"
              placeholderTextColor="#8B8F8B"
              autoCapitalize="none"
              style={styles.voucherInput}
            />
            <View style={styles.searchCircle} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sheetScroll}>
            {filteredOffers.map(offer => {
              const isSelected = offer.id === draftOfferId;
              return (
                <Pressable
                  key={offer.id}
                  onPress={() =>
                    setDraftOfferId(prev =>
                      prev === offer.id ? null : offer.id,
                    )
                  }
                  style={[styles.card, isSelected && styles.cardSelected]}>
                  <View style={styles.cardTopRow}>
                    <View style={styles.pinRow}>
                      <View style={styles.ticketBadge}>
                        <Text style={styles.ticketStar}>{'\u2605'}</Text>
                      </View>
                      <Text style={styles.offerCode}>{offer.code}</Text>
                    </View>
                    <SelectedCircle selected={isSelected} />
                  </View>

                  <Text style={styles.offerBullet}>{'\u2022'} {offer.title}</Text>
                  <Text style={styles.offerBullet}>
                    {'\u2022'} {offer.validUntil}
                  </Text>
                  <Text style={styles.termsText}>Term &amp; Conditions</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Pressable
            onPress={() => onApply(draftOfferId)}
            style={styles.confirmButton}
            accessibilityRole="button"
            accessibilityLabel="Apply Offer">
            <Text style={styles.confirmText}>Apply Offer</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

type PaymentModalProps = {
  visible: boolean;
  methods: PaymentMethodOption[];
  selectedPaymentId: string;
  onClose: () => void;
  onConfirm: (paymentId: string) => void;
  onAddMethod: (label: string) => void;
};

export function PaymentMethodBottomModal({
  visible,
  methods,
  selectedPaymentId,
  onClose,
  onConfirm,
  onAddMethod,
}: PaymentModalProps) {
  const [draftId, setDraftId] = useState(selectedPaymentId);
  const [adding, setAdding] = useState(false);
  const [newMethodName, setNewMethodName] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setDraftId(selectedPaymentId);
      setAdding(false);
      setNewMethodName('');
      setErrorMsg(null);
    }
  }, [visible, selectedPaymentId]);

  const handleSaveMethod = () => {
    if (!newMethodName.trim()) {
      setErrorMsg('Please enter a payment method label.');
      return;
    }
    onAddMethod(newMethodName);
    setAdding(false);
    setNewMethodName('');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <ModalHeader title="Select Payment Method" onClose={onClose} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sheetScroll}>
            {methods.map(method => {
              const isSelected = method.id === draftId;
              return (
                <Pressable
                  key={method.id}
                  onPress={() => setDraftId(method.id)}
                  style={[
                    styles.paymentCard,
                    isSelected && styles.cardSelected,
                  ]}>
                  <View style={styles.pinRow}>
                    <View style={styles.payIconBadge}>
                      <Text style={styles.payIconText}>
                        {method.iconType === 'cash'
                          ? '\uD83D\uDCB5'
                          : method.iconType === 'bank'
                            ? '$'
                            : '\uD83D\uDCB3'}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.paymentLabel,
                        isSelected && styles.paymentLabelActive,
                      ]}>
                      {method.label}
                    </Text>
                  </View>
                  <SelectedCircle selected={isSelected} />
                </Pressable>
              );
            })}

            {adding ? (
              <View style={styles.inlineForm}>
                <Text style={styles.inlineTitle}>Add Payment Method</Text>
                <TextInput
                  value={newMethodName}
                  onChangeText={setNewMethodName}
                  placeholder="e.g. Apple Pay, Visa •••• 4242"
                  placeholderTextColor="#8B8F8B"
                  style={styles.inlineInput}
                />
                <View style={styles.inlineActions}>
                  <Pressable
                    onPress={() => setAdding(false)}
                    style={styles.inlineCancel}>
                    <Text style={styles.inlineCancelText}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    onPress={handleSaveMethod}
                    style={styles.inlineSave}>
                    <Text style={styles.inlineSaveText}>Save</Text>
                  </Pressable>
                </View>
              </View>
            ) : null}

            <Pressable
              onPress={() => setAdding(true)}
              style={styles.addRow}
              accessibilityRole="button"
              accessibilityLabel="Add Payment Method">
              <View style={styles.plusCircle}>
                <Text style={styles.plusText}>+</Text>
              </View>
              <Text style={styles.addRowText}>Add Payment Method</Text>
            </Pressable>
          </ScrollView>

          <Pressable
            onPress={() => onConfirm(draftId)}
            style={styles.confirmButton}
            accessibilityRole="button"
            accessibilityLabel="Confirm Payment Method">
            <Text style={styles.confirmText}>Confirm Payment Method</Text>
          </Pressable>
        </View>
        {errorMsg ? (
          <View style={styles.innerAlertOverlay}>
            <InfoDialogCard
              title="Missing Name"
              message={errorMsg}
              onClose={() => setErrorMsg(null)}
            />
          </View>
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    marginBottom: 14,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#DCE0DC',
    alignSelf: 'center',
    marginBottom: 14,
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#181818',
  },
  closeX: {
    fontSize: 18,
    color: '#222222',
    padding: 4,
  },
  sheetScroll: {
    gap: 12,
    paddingBottom: 16,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8EBE8',
    backgroundColor: '#FFFFFF',
    padding: 14,
  },
  cardSelected: {
    borderWidth: 1.8,
    borderColor: '#116B22',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  pinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  greenPin: {
    fontSize: 13,
    color: '#116B22',
  },
  cardTag: {
    fontSize: 13,
    fontWeight: '600',
    color: '#222222',
  },
  cardTagActive: {
    color: '#116B22',
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    width: 9,
    height: 5,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: '#116B22',
    transform: [{ rotate: '-45deg' }],
    marginTop: -2,
  },
  addrMeta: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#181818',
  },
  addrLine: {
    marginTop: 4,
    fontSize: 12.5,
    color: '#4A4E4A',
    lineHeight: 18,
  },
  editPill: {
    marginTop: 12,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#D0D4D0',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  editPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#222222',
  },
  addRow: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8EBE8',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  plusCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#A9DFB4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusText: {
    color: '#116B22',
    fontSize: 16,
    fontWeight: '700',
    marginTop: -1,
  },
  addRowText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#181818',
  },
  confirmButton: {
    marginTop: 6,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  inlineForm: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE2DC',
    backgroundColor: '#FAFAFA',
    padding: 12,
    gap: 8,
  },
  inlineTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#181818',
  },
  inlineInput: {
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE0DC',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    fontSize: 13.5,
    color: '#181818',
  },
  inlineActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 4,
  },
  inlineCancel: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D0D4D0',
  },
  inlineCancelText: {
    fontSize: 12.5,
    color: '#4A4E4A',
    fontWeight: '600',
  },
  inlineSave: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#116B22',
  },
  inlineSaveText: {
    fontSize: 12.5,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  voucherInputBox: {
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#E2E5E2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  voucherInput: {
    flex: 1,
    fontSize: 14,
    color: '#181818',
    paddingVertical: 0,
  },
  searchCircle: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    borderWidth: 1.6,
    borderColor: '#222222',
  },
  ticketBadge: {
    width: 24,
    height: 18,
    borderRadius: 4,
    backgroundColor: '#98D5A4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ticketStar: {
    fontSize: 10,
    color: '#116B22',
  },
  offerCode: {
    fontSize: 14,
    fontWeight: '600',
    color: '#116B22',
  },
  offerBullet: {
    fontSize: 13,
    color: '#2A2E2A',
    marginTop: 4,
  },
  termsText: {
    marginTop: 10,
    fontSize: 12.5,
    fontWeight: '600',
    color: '#222222',
  },
  paymentCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8EBE8',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  payIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#CBEAD0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  payIconText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#116B22',
  },
  paymentLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#181818',
  },
  paymentLabelActive: {
    color: '#116B22',
  },
  innerAlertOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
