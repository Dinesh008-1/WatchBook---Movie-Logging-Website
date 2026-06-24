let watchlistMovies = [];
let searchResults = [];
console.log("script loaded");
const API = 'http://localhost:5000/api/movies';


async function searchMovie() {
  const title = document.getElementById('movieInput').value;
  const res = await fetch(`${API}/search?title=${encodeURIComponent(title)}`);
  const data = await res.json();
  if (data.error) return alert(data.error);
  searchResults = data;
  renderPreview(data); // show a card with an "Add to Watchlist" button
}

async function addToWatchlist(movie) {
  await fetch(API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      tmdbId: movie.id,
      title: movie.title,
      releaseDate: movie.release_date,
      posterPath: movie.poster_path,
      rating: movie.vote_average,
      overview: movie.overview
    })
  });
// alert("Movie Added");
  loadWatchlist();
}

async function addToWatchlistById(id) {
  const movie = searchResults.find(m => m.id === id);

  if (!movie) return;

  await addToWatchlist(movie);
}

function renderPreview(movies) {
  const results = document.getElementById("results");

  results.innerHTML = "";

  movies.forEach(movie => {
    const poster = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "";

    results.innerHTML += `
      <div class="movie-card">
        <img src="${poster}" alt="${movie.title}">
        <div class="movie-info">
          <h3>${movie.title}</h3>
          <p>${movie.release_date || "Unknown Date"}</p>
          <p>⭐ ${movie.vote_average}</p>

          <button onclick="addToWatchlistById(${movie.id})">
            Add to Watchlist
          </button>
        </div>
      </div>
    `;
  });
}
// function renderWatchlist(movies) {
//   const watchlist = document.getElementById("watchlist");

//   watchlist.innerHTML = "";

//   movies.forEach(movie => {
//     const poster =
//       `https://image.tmdb.org/t/p/w500${movie.posterPath}`;

//     watchlist.innerHTML += `
//       <div class="movie-card">
//         <img src="${poster}" alt="${movie.title}">
//         <div class="movie-info">
//           <h3>${movie.title}</h3>
//           <p>${movie.releaseDate}</p>
//           <p>⭐ ${movie.rating}</p>
//         </div>
//       </div>
//     `;
//   });
// }
//2
// function renderWatchlist(movies) {
//   console.log("renderWatchlist called");

//   const watchlist = document.getElementById("watchlist");

//   watchlist.innerHTML = "";

//   movies.forEach(movie => {
//     console.log(movie);

//     watchlist.innerHTML += `
//       <div class="movie-card">
//         <h3>${movie.title}</h3>
//       </div>
//     `;
//   });
// }

function renderWatchlist(movies) {
  const watchlist = document.getElementById("watchlist");

  watchlist.innerHTML = "";

  movies.forEach(movie => {
    const poster = movie.posterPath
      ? `https://image.tmdb.org/t/p/w500${movie.posterPath}`
      : "https://via.placeholder.com/220x320?text=No+Poster";

    watchlist.innerHTML += `
      <div class="movie-card">
        <img src="${poster}">
        <div class="movie-info">
          <h3>${movie.title || "No Title"}</h3>
          <p>${movie.releaseDate || "Unknown Date"}</p>
          <p>⭐ ${movie.rating || "N/A"}</p>
           <button onclick="deleteMovie('${movie._id}')">
              Delete
            </button>
        </div>
      </div>
    `;
  });
}

function pickRandomMovie() {

  if (watchlistMovies.length === 0) {
    alert("Watchlist is empty");
    return;
  }

  const randomMovie =
    watchlistMovies[
      Math.floor(Math.random() * watchlistMovies.length)
    ];

  const poster =
    `https://image.tmdb.org/t/p/w500${randomMovie.posterPath}`;

  document.getElementById("randomMovie").innerHTML = `
    <div class="movie-card">
      <img src="${poster}">
      <div class="movie-info">
        <h3>${randomMovie.title}</h3>
        <p>${randomMovie.releaseDate}</p>
        <p>⭐ ${randomMovie.rating}</p>
      </div>
    </div>
  `;
}

async function loadWatchlist() {
  const res = await fetch(API);
  const movies = await res.json();
  watchlistMovies = movies;
  renderWatchlist(movies);
}
async function deleteMovie(id) {
  await fetch(`${API}/${id}`, {
    method: 'DELETE'
  });

  loadWatchlist();
}
loadWatchlist();
//dissapearing searched element on clicking outside
document.addEventListener("click", (e) => {
  const searchShell = document.querySelector(".search-shell");
  const results = document.getElementById("results");

  if (!searchShell.contains(e.target)) {
    results.innerHTML = "";
  }
});
//Search on enter
document
  .getElementById("movieInput")
  .addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      searchMovie();
    }
  });