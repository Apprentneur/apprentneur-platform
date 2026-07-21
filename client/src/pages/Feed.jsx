// client/src/pages/Feed.jsx
import { useEffect, useState } from 'react';
import API from '../api';
import VideoCard from '../components/VideoCard';

function Feed() {
  const [videos, setVideos]     = useState([]);
  const [level, setLevel]       = useState('');
  const [vocation, setVocation] = useState('');

  useEffect(() => {
    API.get('/videos', { params: { level, vocation } })
       .then(res => setVideos(res.data))
       .catch(console.error);
  }, [level, vocation]);

  return (
    <div className='max-w-6xl mx-auto px-4 py-8'>
      <h1 className='text-2xl font-bold text-gray-800 mb-6'>Learn from the Community</h1>

      {/* Filter bar */}
      <div className='flex gap-3 mb-8 flex-wrap'>
        {['', 'introductory', 'intermediate', 'advanced'].map(l => (
          <button key={l} onClick={() => setLevel(l)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              level === l ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}>{l || 'All Levels'}</button>
        ))}
      </div>

      {/* Video grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
        {videos.map(v => <VideoCard key={v.id} video={v} />)}
      </div>
    </div>
  );
}

export default Feed;