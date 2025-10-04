import axios from "axios";

const API_URL = "http://10.1.3.84:3000/api"; // nếu emulator Android

export const authApi = {
  login: async (email: string, password: string) => {
    // console.log("📡 Gửi request tới:", `${API_URL}/login`, { email, password });
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      // console.log("✅ Phản hồi BE:", res.data);
      return res.data;
    } catch (err: any) {
      // console.log("🔥 Lỗi axios:", err);
      // console.log("🔍 err.message:", err.message);
      // console.log("🔍 err.code:", err.code);
      // console.log("🔍 err.config:", err.config?.url);
      // console.log("🔍 err.response:", err.response?.data);
      return { success: false, message: err.response?.data?.message || err.response?.data?.error || "Lỗi server" };
    }
  },
};