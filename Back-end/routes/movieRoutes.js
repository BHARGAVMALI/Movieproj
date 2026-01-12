const express = require("express");
const router = express.Router();

const {
  addMovie,
  updateMovie,
  deleteMovie,
  getMovies,
} = require("../controllers/movieController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

router.get("/", getMovies);

router.post("/", protect, admin, addMovie);
router.put("/:id", protect, admin, updateMovie);
router.delete("/:id", protect, admin, deleteMovie);

module.exports = router;
