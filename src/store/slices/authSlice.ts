// src/store/slices/authSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

type User = {
  id?: number;
  name?: string;
  token?: string;
  role?: string;
};

type AuthState = {
  user: User | null;
  loading: boolean;
  error: string | null;
};

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

// مثال: تسجيل دخول (تعدل URL حسب API عندك)
export const login = createAsyncThunk(
  "auth/login",
  async (credentials: { username: string; password: string }) => {
    const res = await axios.post("/api/auth/login", credentials);
    return res.data; // افترض أن الرد يحتوي على { user, token }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
    },
    logout(state) {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.user = action.payload.user ?? action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "خطأ في تسجيل الدخول";
      });
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
