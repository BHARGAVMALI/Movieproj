const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Movie = require("../models/Movie");
const connectDB = require("../config/db");

dotenv.config();
connectDB();

const movies = [
  {
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over years of incarceration.",
    rating: 9.3,
  },
  {
    title: "The Godfather",
    description: "The aging patriarch transfers control to his son.",
    rating: 9.2,
  },
  {
    title: "The Dark Knight",
    description: "Batman faces the Joker in Gotham City.",
    rating: 9.0,
  },
  {
    title: "12 Angry Men",
    description: "A jury deliberates the fate of a young man.",
    rating: 9.0,
  },
  {
    title: "Schindler’s List",
    description: "A businessman saves Jewish refugees during WWII.",
    rating: 8.9,
  },
  {
    title: "The Lord of the Rings: Return of the King",
    description: "The final battle for Middle-earth.",
    rating: 8.9,
  },
  {
    title: "Pulp Fiction",
    description: "Crime stories intertwine in Los Angeles.",
    rating: 8.9,
  },
  {
    title: "Fight Club",
    description: "An underground fight club spirals out of control.",
    rating: 8.8,
  },
  {
    title: "Forrest Gump",
    description: "A simple man witnesses historical moments.",
    rating: 8.8,
  },
  {
    title: "Inception",
    description: "A thief steals secrets through dream-sharing.",
    rating: 8.8,
  },

  // ADD MORE (duplicate pattern)
];

// 🔁 Duplicate movies to reach 30+
const expandedMovies = [];
for (let i = 1; i <= 3; i++) {
  movies.forEach((movie) => {
    expandedMovies.push({
      ...movie,
      title: `${movie.title} (${i})`,
    });
  });
}

const importData = async () => {
  try {
    await Movie.deleteMany();
    await Movie.insertMany(expandedMovies);
    console.log("✅ Movies Seeded Successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
