import React from 'react'

const MovieCard = (props) => {
  return (
    <div className="movie-card">
  <div className="poster-container">
    <img
      src={props.poster}
      alt={props.movieName}
      className="movie-poster"
    />

    <div className="rating-badge">
      ⭐ {props.rating}
    </div>
    <a
    href={props.trailer}
    target="_blank"
    rel="noreferrer"
    className="trailer-btn"
  >
    ▶ Teaser
  </a>
  </div>

  <div className="card">
    <h3>{props.movieName}</h3>

    <p><strong>Actors:</strong> {props.actors}</p>

    <p><strong>Release Date:</strong> {props.releaseDate}</p>

    <p>{props.description}</p>
  </div>
</div>
  );
};

export default MovieCard;