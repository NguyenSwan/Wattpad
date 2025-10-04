import React, { useEffect, useRef } from "react";
import { Animated, Text } from "react-native";
import { styles } from "./Snackbar.ts";

type SnackbarProps = {
  visible?: boolean;
  message?: string;
  type?: "success" | "error";
  onHide?: () => void;
};

const Snackbar: React.FC<SnackbarProps> = ({ visible, message, type, onHide }) => {

  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      // Show
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();

      // Auto hide sau 3s
      const timer = setTimeout(() => {
        if (onHide) onHide();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible, onHide, slideAnim]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        type === "error" ? styles.error : styles.success,
        { transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

export default Snackbar;
