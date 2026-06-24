// const mongoose = require('mongoose');

// const movieSchema = new mongoose.Schema({
//   imdbID: String,
//   title: String,
//   year: String,
//   poster: String,
//   rating: String,
//   plot: String,
//   watched: { type: Boolean, default: false }
// });

// module.exports = mongoose.model('Movie', movieSchema);
const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  tmdbId: Number,
  title: String,
  releaseDate: String,
  posterPath: String,
  rating: Number,
  overview: String,
  watched: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model('Movie', movieSchema);