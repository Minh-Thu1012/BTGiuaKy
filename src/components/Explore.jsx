import React, { useState, useMemo } from "react";
import movies from "../data/movies";       
import MovieItem from "./movie-item";
import "./Explore.css";

export default function Explore() {
  const [selected, setSelected] = useState(movies[0]);

  const visibleMovies = useMemo(
    () => movies.filter((m) => m.id !== selected.id),
    [selected]
  );

  return (
    <section className="explore">

      <h2 className="explore-title">Explore</h2>
      <p className="explore-subtitle">What are you gonna watch today ?</p>

      <div className="banner">
        <img src={selected.image} alt={selected.movieName} />
        <div className="banner-content">
          <h2>{selected.movieName}</h2>
          <p>{selected.description}</p>
        </div>
      </div>

      <h3 className="section-title">New Release</h3>
      <div className="movie-grid">
        {visibleMovies.map((m) => (
          <MovieItem key={m.id} movie={m} onSelect={setSelected} />
        ))}
      </div>
    </section>
  );
}
