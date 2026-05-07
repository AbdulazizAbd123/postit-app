import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import * as ENV from "../config";

const initialState = {
  posts: [],
  comments: [],
  likes: [],
  status: "idle",
  error: null,
};

// Thunk for saving post
export const savePost = createAsyncThunk(
  "posts/savePost",
  async (postData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${ENV.SERVER_URL}/savePost`, {
        postMsg: postData.postMsg,
        email: postData.email,
      });

      const post = response.data.post;
      return post;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response?.data || "Save post failed");
    }
  },
);

// Thunk for getting the posts messages
export const getPosts = createAsyncThunk(
  "post/getPosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${ENV.SERVER_URL}/getPosts`);
      return response.data.posts || [];
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response?.data || "Get posts failed");
    }
  },
);

// Thunk for like and dislike
export const likePost = createAsyncThunk(
  "posts/likePost",
  async (postData, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${ENV.SERVER_URL}/likePost/${postData.postId}`,
        {
          userId: postData.userId,
        },
      );

      const post = response.data.post;
      return post;
    } catch (error) {
      console.log(error);
      return rejectWithValue(error.response?.data || "Like post failed");
    }
  },
);

const postSlice = createSlice({
  name: "posts",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Saving post
      .addCase(savePost.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(savePost.fulfilled, (state, action) => {
        state.status = "succeeded";
        if (action.payload) {
          state.posts.unshift(action.payload);
        }
      })
      .addCase(savePost.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Getting all posts
      .addCase(getPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.posts = action.payload || [];
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
        state.posts = state.posts || [];
      })

      // Like and dislike
      .addCase(likePost.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(likePost.fulfilled, (state, action) => {
        state.status = "succeeded";

        if (!action.payload) {
          return;
        }

        const updatedPostIndex = state.posts.findIndex(
          (post) => post._id === action.payload._id,
        );

        if (updatedPostIndex !== -1) {
          state.posts[updatedPostIndex].likes = action.payload.likes;
        }
      })
      .addCase(likePost.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default postSlice.reducer;
