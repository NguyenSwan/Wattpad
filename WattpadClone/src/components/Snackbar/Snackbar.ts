import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 40,
    right: 20,
    minWidth: 180,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  success: {
    backgroundColor: "#28a745", 
  },
  error: {
    backgroundColor: "#dc3545", 
  },
});
