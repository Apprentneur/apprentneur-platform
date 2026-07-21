const express  = require('express');
const router   = express.Router();
const supabase = require('../supabase');
const auth     = require('../middleware/auth');

// Middleware: only staff can access these routes
const staffOnly = async (req, res, next) => {
  if (!req.user.is_staff) return res.status(403).json({ error: 'Staff only' });
  next();
};

// GET /api/staff/queue — untagged videos awaiting classification
router.get('/queue', auth, staffOnly, async (req, res) => {
  const { data, error } = await supabase.from('videos')
    .select('*, users(full_name)')
    .eq('is_published', false)
    .order('created_at', { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /api/staff/tag/:videoId — staff classifies a video
router.post('/tag/:videoId', auth, staffOnly, async (req, res) => {
  const { level, vocation, theme, outcome_type } = req.body;
  try {
    await supabase.from('video_tags').upsert([{
      video_id: req.params.videoId, tagged_by: req.user.id,
      level, vocation, theme, outcome_type
    }]);
    await supabase.from('videos').update({
      level, vocation, theme, outcome_type, is_published: true
    }).eq('id', req.params.videoId);
    res.json({ message: 'Video tagged and published' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
