// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Start coding here...
// Task 1
const topRatedMovies = movies.filter(movie => movie.rating >= 8);

// Task 2
const movieTitles = topRatedMovies.map(
  movie => `${movie.title} (${movie.genre}) - ${movie.rating} ⭐`
);

document.getElementById("movie-items").innerHTML =
  movieTitles.map(title => `<li>${title}</li>`).join("");

// Task 3
function recommend(movie, minRating = 8) {
  return movie.rating >= minRating;
}

document.getElementById("frozen-result").textContent = recommend(movies[1]);
document.getElementById("interstellar-result").textContent = recommend(movies[3]);