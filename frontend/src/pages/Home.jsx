import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../features/movies/movieSlice";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  Pagination,
  Stack,
} from "@mui/material";

function Home() {
  const dispatch = useDispatch();

  const { movies, page, pages, isLoading } = useSelector(
    (state) => state.movies
  );

  const { userInfo } = useSelector((state) => state.auth);

  const [keyword, setKeyword] = useState("");
  const [sortBy, setSortBy] = useState("title");

  useEffect(() => {
    dispatch(fetchMovies({ page: 1, sortBy, keyword }));
  }, [dispatch, sortBy, keyword]);

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        IMDb Top Movies
      </Typography>

      {/* 🔍 Search & Sort */}
      <div style={{ marginBottom: "20px" }}>
        <TextField
          label="Search movie"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ marginRight: "15px", width: "250px" }}
        />

        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <MenuItem value="title">Sort by Title</MenuItem>
          <MenuItem value="rating">Sort by Rating</MenuItem>
        </Select>
      </div>

      {/* 🎬 MOVIE GRID */}
      {isLoading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {movies.map((movie, index) => (
            <Grid key={movie._id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6">
                    #{(page - 1) * 10 + index + 1} {movie.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    ⭐ Rating: {movie.rating}
                  </Typography>

                  <Typography variant="body2" style={{ marginTop: "10px" }}>
                    {movie.description}
                  </Typography>

                  {/* 👑 ADMIN ACTIONS */}
                  {userInfo?.role === "admin" && (
                    <div style={{ marginTop: "15px" }}>
                      <Button
                        variant="outlined"
                        size="small"
                        style={{ marginRight: "10px" }}
                      >
                        Edit
                      </Button>

                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                      >
                        Delete
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* 📄 PAGINATION */}
      <Stack spacing={2} alignItems="center" marginTop={4}>
        <Pagination
          count={pages}
          page={page}
          color="primary"
          onChange={(e, value) =>
            dispatch(fetchMovies({ page: value, sortBy, keyword }))
          }
        />
      </Stack>
    </div>
  );
}

export default Home;
