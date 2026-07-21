const express  = require('express');
const router   = express.Router();
const supabase = require('../supabase');
const auth     = require('../middleware/auth');

// POST /api/ratings — learner submits a star rating
router.post('/', auth, async (req, res) => {
  const { video_id, rating } = req.body;
  const user_id = req.user.id;
  try {
    // Upsert: insert or update if already rated
    const { error: ratingError } = await supabase.from('ratings')
      .upsert([{ video_id, user_id, rating }], { onConflict: 'video_id,user_id' });
    if (ratingError) throw ratingError;

    // Recalculate average rating for this video
    const { data: ratings } = await supabase.from('ratings')
      .select('rating').eq('video_id', video_id);
    const avg = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;

    await supabase.from('videos').update({
      avg_rating: avg.toFixed(2),
      rating_count: ratings.length
    }).eq('id', video_id);

    res.json({ message: 'Rating saved', avg_rating: avg.toFixed(2) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
