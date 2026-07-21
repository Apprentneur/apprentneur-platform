const express    = require('express');
const router     = express.Router();
const cloudinary = require('cloudinary').v2;
const multer     = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const supabase   = require('../supabase');
const auth       = require('../middleware/auth');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Configure multer to send uploads to Cloudinary
const storage = new CloudinaryStorage({
  cloudinary,
  params: { folder: 'apprentneur-videos', resource_type: 'video' }
});
const upload = multer({ storage });

// GET /api/videos — fetch the browsable feed (published, sorted by rating)
router.get('/', async (req, res) => {
  const { level, vocation, theme } = req.query;
  let query = supabase.from('videos').select('*, users(full_name, profile_picture)')
    .eq('is_published', true).order('avg_rating', { ascending: false });
  if (level)    query = query.eq('level', level);
  if (vocation) query = query.eq('vocation', vocation);
  if (theme)    query = query.eq('theme', theme);
  const { data, error } = await query;
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /api/videos/upload — MA submits a video (requires login)
router.post('/upload', auth, upload.single('video'), async (req, res) => {
  const { title, description, vocation } = req.body;
  const video_url = req.file.path;
  const { data, error } = await supabase.from('videos')
    .insert([{ title, description, vocation, video_url,
              uploader_id: req.user.id, is_published: false }])
    .select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// GET /api/videos/:id — single video detail
router.get('/:id', async (req, res) => {
  const { data, error } = await supabase.from('videos')
    .select('*, users(full_name, profile_picture)')
    .eq('id', req.params.id).single();
  if (error) return res.status(404).json({ error: 'Video not found' });
  res.json(data);
});

module.exports = router;
