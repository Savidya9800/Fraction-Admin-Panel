import { create } from "zustand";
import createAxiosInstance from "@/lib/http-instance";

interface LoginState {
  login: (email: string, password: string) => Promise<void>;
}

export const useLoginStore = create<LoginState>(() => ({
  login: async (email, password) => {
    try {
      const axiosInstance = await createAxiosInstance();
      const response = await axiosInstance.post("/users/login", {
        email,
        password,
      });
      // You can store token or user info here if needed
      // For now, just show success
      alert(`Logged in as ${email}`);
      // Example: localStorage.setItem('token', response.data.token);
    } catch (error: any) {
      alert(error?.response?.data?.error || "Login failed");
    }
  },
}));
