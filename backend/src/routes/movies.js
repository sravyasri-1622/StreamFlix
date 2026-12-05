
const router = require("express").Router();
const supabase = require("../config/supabase");

// Convert Supabase movie data to frontend format
function formatMovie(movie) {
  return {
    ...movie,
    _id: movie.id,
    poster: movie.poster_url,
    backdrop: movie.backdrop_url,
    year: movie.release_year,
    trailerUrl: movie.trailer_url,
    videoUrl: movie.video_url,
    createdAt: movie.created_at
  };
}

// GET all movies
router.get("/", async (req, res, next) => {
  try {
    let query = supabase
      .from("movies")
      .select("*");

    if (req.query.search) {
      query = query.ilike(
        "title",
        `%${req.query.search}%`
      );
    }

    if (req.query.genre) {
      query = query.contains(
        "genre",
        [req.query.genre]
      );
    }

    if (req.query.language) {
      query = query.ilike(
        "language",
        req.query.language
      );
    }

    const { data, error } = await query
      .order("featured", { ascending: false })
      .order("views", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json((data || []).map(formatMovie));

  } catch (error) {
    next(error);
  }
});

// GET movie by ID
router.get("/:id", async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("movies")
      .select("*")
      .eq("id", req.params.id)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        message: "Movie not found."
      });
    }

    res.json(formatMovie(data));

  } catch (error) {
    next(error);
  }
});

module.exports = router;
