const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Movie = require("./models/Movie");
const imdbTop250Movies = require("./data/imdbTop250movies");

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // Clear existing movies
    await Movie.deleteMany();

    // Insert IMDb movies
    await Movie.insertMany(imdbTop250Movies);

    console.log("✅ IMDb Top Movies Imported Successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Error importing data:", error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Movie.deleteMany();
    console.log("🗑 Movies Deleted");
    process.exit();
  } catch (error) {
    console.error("❌ Error deleting data:", error);
    process.exit(1);
  }
};

// Command line flags
if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
