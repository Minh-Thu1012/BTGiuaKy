import React from "react";
import "./movie-item.css";

export default function MovieItem({ movie, onSelect }) {
  return (
    <div className="movie-item" onClick={() => onSelect(movie)}>
      <div className="movie-thumbnail">
        <img src={movie.image} alt={movie.movieName} />
      </div>
      <h3>{movie.movieName}</h3>
    </div>
  );
}
