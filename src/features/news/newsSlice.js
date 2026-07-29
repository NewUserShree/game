import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { newsApi } from '../../api/newsApi';

export const fetchFootballNews = createAsyncThunk(
  'news/fetchFootballNews',
  async (_, { rejectWithValue }) => {
    try {
      const res = await newsApi.getFootballNews();
      return res.articles || res.results || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchTrendingNews = createAsyncThunk(
  'news/fetchTrendingNews',
  async (_, { rejectWithValue }) => {
    try {
      const res = await newsApi.getTrendingNews();
      return res.articles || res.results || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const newsSlice = createSlice({
  name: 'news',
  initialState: {
    articles: [],
    trending: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFootballNews.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFootballNews.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.articles = action.payload;
      })
      .addCase(fetchFootballNews.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchTrendingNews.fulfilled, (state, action) => {
        state.trending = action.payload;
      });
  },
});

export default newsSlice.reducer;
