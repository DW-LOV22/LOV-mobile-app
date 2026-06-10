import React, { useEffect } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { Colors } from '../constants/colors';

interface ToastProps {
  message: string;
  visible: boolean;
}

const Toast = ({ message, visible }: ToastProps) => {
  const translateY = new Animated.Value(100);

  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  return (
    <Animated.View
      style={[
        styles.toast,
        {
          transform: [{ translateY }],
        },
      ]}
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: Colors.violet,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 25,
  },
  text: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.4,
    textAlign: 'center',
  },
});

export default Toast;