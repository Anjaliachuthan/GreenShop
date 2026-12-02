import React, { useState } from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type IconType = 'person' | 'email' | 'key';

type AuthInputProps = {
  icon: IconType;
  label?: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  errorText?: string;
};

function FieldIcon({ type, color }: { type: IconType; color: string }) {
  if (type === 'person') {
    return (
      <View style={styles.iconBox}>
        <View style={[styles.personHead, { borderColor: color }]} />
        <View style={[styles.personBody, { borderColor: color }]} />
      </View>
    );
  }
  if (type === 'email') {
    return (
      <View style={styles.iconBox}>
        <View style={[styles.envelope, { borderColor: color }]}>
          <View style={[styles.envelopeFlap, { borderColor: color }]} />
        </View>
      </View>
    );
  }
  return (
    <View style={styles.iconBox}>
      <View style={styles.keyWrapper}>
        <View style={[styles.keyHead, { borderColor: color }]} />
        <View style={[styles.keyShaft, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <View style={styles.eyeBox}>
      <View style={styles.eyeOutline}>
        <View style={styles.eyePupil} />
      </View>
      {!visible ? <View style={styles.eyeSlash} /> : null}
    </View>
  );
}

export function AuthInput({
  icon,
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  errorText,
}: AuthInputProps) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secureTextEntry);

  const hasError = Boolean(errorText);
  const borderColor = hasError
    ? '#E53935'
    : focused
      ? '#116B22'
      : '#E2E5E2';
  const labelColor = hasError ? '#E53935' : '#6B726B';

  return (
    <View style={styles.wrapper}>
      <View style={[styles.container, { borderColor }]}>
        <FieldIcon type={icon} color="#8E938E" />

        <View style={styles.inputColumn}>
          {label ? (
            <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
          ) : null}
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#7A7F7A"
            secureTextEntry={secureTextEntry ? hidden : false}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={styles.input}
          />
        </View>

        {secureTextEntry ? (
          <Pressable
            onPress={() => setHidden(prev => !prev)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}>
            <EyeIcon visible={!hidden} />
          </Pressable>
        ) : null}
      </View>

      {hasError ? <Text style={styles.errorText}>{errorText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  container: {
    minHeight: 58,
    borderRadius: 29,
    borderWidth: 1.3,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  iconBox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  personHead: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    marginBottom: 2,
  },
  personBody: {
    width: 14,
    height: 7,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderWidth: 1.5,
    borderBottomWidth: 0,
  },
  envelope: {
    width: 18,
    height: 13,
    borderRadius: 3,
    borderWidth: 1.5,
    overflow: 'hidden',
    alignItems: 'center',
  },
  envelopeFlap: {
    width: 11,
    height: 11,
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    transform: [{ rotate: '45deg' }],
    marginTop: -6,
  },
  keyWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    transform: [{ rotate: '-45deg' }],
  },
  keyHead: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    borderWidth: 1.5,
  },
  keyShaft: {
    width: 9,
    height: 1.6,
    marginLeft: -1,
  },
  inputColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    marginBottom: 2,
  },
  input: {
    fontSize: 15,
    color: '#181818',
    paddingVertical: 0,
    margin: 0,
  },
  eyeBox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  eyeOutline: {
    width: 18,
    height: 11,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#7A7F7A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyePupil: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#7A7F7A',
  },
  eyeSlash: {
    position: 'absolute',
    width: 20,
    height: 1.6,
    backgroundColor: '#7A7F7A',
    transform: [{ rotate: '-35deg' }],
  },
  errorText: {
    color: '#E53935',
    fontSize: 12,
    marginTop: 6,
    marginLeft: 18,
  },
});

export default AuthInput;
