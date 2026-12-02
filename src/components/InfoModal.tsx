import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

type InfoDialogCardProps = {
  title: string;
  message: string;
  confirmLabel?: string;
  onClose: () => void;
};

export function InfoDialogCard({
  title,
  message,
  confirmLabel = 'OK',
  onClose,
}: InfoDialogCardProps) {
  return (
    <View style={styles.backdrop}>
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>i</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        <Pressable
          onPress={onClose}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={confirmLabel}>
          <Text style={styles.buttonText}>{confirmLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}

type InfoModalProps = InfoDialogCardProps & {
  visible: boolean;
};

export function InfoModal({
  visible,
  title,
  message,
  confirmLabel,
  onClose,
}: InfoModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <InfoDialogCard
        title={title}
        message={message}
        confirmLabel={confirmLabel}
        onClose={onClose}
      />
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 26,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 6,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E7F5EA',
    borderWidth: 1.5,
    borderColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  iconText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#116B22',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#181818',
    textAlign: 'center',
  },
  message: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: '#555A55',
    textAlign: 'center',
  },
  button: {
    marginTop: 20,
    width: '100%',
    height: 46,
    borderRadius: 23,
    backgroundColor: '#116B22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default InfoModal;
