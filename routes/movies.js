const express = require('express');
const axios = require('axios');
const Movie = require('../models/Movie.js');
const router = express.Router();

// Search OMDb (doesn't save yet — just fetches info)
router.get('/search', async (req, res) => {
  const { title } = req.query;

  try {
    const { data } = await axios.get(
      'https://api.themoviedb.org/3/search/movie',
      {
        params: {
          query: title
        },
        headers: {
          Authorization: `Bearer ${process.env.TMDB_TOKEN}`
        }
      }
    );

    res.json(data.results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Save a movie to the watchlist
router.post('/', async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ error: 'Could not save movie' });
  }
});

// Get all saved movies
router.get('/', async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

// Mark watched
router.patch('/:id', async (req, res) => {
  const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(movie);
});

// Delete
router.delete('/:id', async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;