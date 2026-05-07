import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

const initialState = {
  value: [],
  user: {},
  isLoading: false,
  isSuccess: false,
  isError: false,
};

// Create the thunk for register new user
export const registerUser = createAsyncThunk(
  "users/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${ENV.SERVER_URL}/registerUser`, {
        name: userData.name,
        email: userData.email,
        password: userData.password,
      });

      const user = response.data.user;
      return user;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response?.data || "Register failed");
    }
  },
);

// Thunk to login
export const login = createAsyncThunk(
  "users/login",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${ENV.SERVER_URL}/login`, {
        email: userData.email,
        password: userData.password,
      });

      const user = response.data.user;
      return user;
    } catch (error) {
      const errorMessage = "Invalid credentials";
      alert(errorMessage);
      return rejectWithValue(error.response?.data || errorMessage);
    }
  },
);

export const logout = createAsyncThunk(
  "/users/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${ENV.SERVER_URL}/logout`);
      return response.data.message;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response?.data || "Logout failed");
    }
  },
);

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.value.push(action.payload);
    },
    deleteUser: (state, action) => {
      state.value = state.value.filter((user) => user.email !== action.payload);
    },
    updateUser: (state, action) => {
      state.value.forEach((user) => {
        if (user.email === action.payload.email) {
          user.name = action.payload.name;
          user.password = action.payload.password;
        }
      });
    },
  },

  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(registerUser.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload || {};
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
      })
      .addCase(login.rejected, (state) => {
        state.user = {};
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
      })

      // Logout
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = {};
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(logout.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      });
  },
});

export const { addUser, deleteUser, updateUser } = userSlice.actions;
export default userSlice.reducer;
