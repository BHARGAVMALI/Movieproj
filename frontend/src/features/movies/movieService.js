import axios from "axios";

const API_URL = "http://localhost:5000/api/movies";

const getMovies = async (page = 1, sortBy = "title", keyword = "") => {
  const response = await axios.get(
    `${API_URL}?page=${page}&sortBy=${sortBy}&keyword=${keyword}`
  );
  return response.data;
};

export default { getMovies };
