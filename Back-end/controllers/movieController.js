const Movie = require("../models/Movie");

// @desc Add movie (Admin)
const addMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error adding movie" });
  }
};

// @desc Update movie (Admin)
const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: "Error updating movie" });
  }
};

// @desc Delete movie (Admin)
const deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Movie removed" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting movie" });
  }
};

// @desc Get movies (Public | Pagination + Sort + Search)
const getMovies = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const sortBy = req.query.sortBy || "title";
    const keyword = req.query.keyword
      ? {
          title: { $regex: req.query.keyword, $options: "i" },
        }
      : {};

    const movies = await Movie.find(keyword)
      .sort({ [sortBy]: 1 })
      .skip(skip)
      .limit(limit);

    const total = await Movie.countDocuments(keyword);

    res.json({
      movies,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch movies" });
  }
};

module.exports = {
  addMovie,
  updateMovie,
  deleteMovie,
  getMovies,
};
