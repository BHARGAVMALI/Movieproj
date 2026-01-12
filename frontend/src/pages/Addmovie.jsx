import React, { useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

function AddMovie() {
  const { user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    rating: "",
    releaseYear: "",
  });

  const { title, description, rating, releaseYear } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/movies",
        { title, description, rating, releaseYear },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      alert("Movie added successfully");
    } catch (error) {
      alert("Error adding movie");
    }
  };

  return (
    <div>
      <h1>Add Movie (Admin)</h1>
      <form onSubmit={onSubmit}>
        <input name="title" placeholder="Title" onChange={onChange} />
        <input name="description" placeholder="Description" onChange={onChange} />
        <input name="rating" placeholder="Rating" onChange={onChange} />
        <input name="releaseYear" placeholder="Year" onChange={onChange} />
        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;
