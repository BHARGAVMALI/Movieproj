import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import movieService from "./movieService";

const initialState = {
  movies: [],
  page: 1,
  pages: 1,
  isLoading: false,
  isError: false,
};

// Fetch movies (search + sort + pagination)
export const fetchMovies = createAsyncThunk(
  "movies/fetchAll",
  async ({ page = 1, sortBy = "title", keyword = "" }, thunkAPI) => {
    try {
      return await movieService.getMovies(page, sortBy, keyword);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message);
    }
  }
);

export const deleteMovie = createAsyncThunk(
  "movies/delete",
  async (id, thunkAPI) => {
    return await movieService.deleteMovie(id);
  }
);


const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // pending
      .addCase(fetchMovies.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      // success
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.movies = action.payload.movies;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
      })

      // error
      .addCase(fetchMovies.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      });
  },
});

export default movieSlice.reducer;
