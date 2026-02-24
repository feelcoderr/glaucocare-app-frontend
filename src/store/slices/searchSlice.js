// FILE: src/store/slices/searchSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { searchApi } from '../../services/api/searchApi';

// Async thunks
export const performSearch = createAsyncThunk(
  'search/performSearch',
  async ({ query, category = null, limit = 5 }, { rejectWithValue }) => {
    try {
      const response = await searchApi.globalSearch(query, category, limit);
      return { query, results: response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Search failed');
    }
  }
);

export const fetchRecentSearches = createAsyncThunk(
  'search/fetchRecentSearches',
  async (_, { rejectWithValue }) => {
    try {
      const response = await searchApi.getRecentSearches();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch recent searches');
    }
  }
);

export const fetchPopularSearches = createAsyncThunk(
  'search/fetchPopularSearches',
  async (_, { rejectWithValue }) => {
    try {
      const response = await searchApi.getPopularSearches();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch popular searches');
    }
  }
);

export const clearRecentSearches = createAsyncThunk(
  'search/clearRecentSearches',
  async (_, { rejectWithValue }) => {
    try {
      await searchApi.clearRecentSearches();
      return true;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to clear searches');
    }
  }
);

// Slice
const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    results: {
      doctors: { items: [], count: 0 },
      blogs: { items: [], count: 0 },
      events: { items: [], count: 0 },
      exercises: { items: [], count: 0 },
      totalResults: 0,
    },
    recentSearches: [],
    popularSearches: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },
    clearResults: (state) => {
      state.query = '';
      state.results = {
        doctors: { items: [], count: 0 },
        blogs: { items: [], count: 0 },
        events: { items: [], count: 0 },
        exercises: { items: [], count: 0 },
        totalResults: 0,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // Perform Search
      .addCase(performSearch.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(performSearch.fulfilled, (state, action) => {
        state.isLoading = false;
        state.query = action.payload.query;
        state.results = action.payload.results;
      })
      .addCase(performSearch.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Recent Searches
      .addCase(fetchRecentSearches.fulfilled, (state, action) => {
        state.recentSearches = action.payload;
      })
      // Fetch Popular Searches
      .addCase(fetchPopularSearches.fulfilled, (state, action) => {
        state.popularSearches = action.payload;
      })
      // Clear Recent Searches
      .addCase(clearRecentSearches.fulfilled, (state) => {
        state.recentSearches = [];
      });
  },
});

export const { setQuery, clearResults } = searchSlice.actions;
export default searchSlice.reducer;
