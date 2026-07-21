// client/src/components/VideoCard.jsx
import { useNavigate } from 'react-router-dom';

function VideoCard({ video }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/video/${video.id}`)}
      className='bg-white rounded-xl shadow hover:shadow-lg cursor-pointer transition-all'
    >
      <img
        src={video.thumbnail_url || '/placeholder.jpg'}
        alt={video.title}
        className='w-full h-44 object-cover rounded-t-xl'
      />
      <div className='p-3'>
        <p className='font-semibold text-gray-800 text-sm'>{video.title}</p>
        <p className='text-xs text-gray-500 mt-1'>
          {video.users?.full_name}  ·  {video.vocation}
        </p>
        <div className='flex items-center gap-1 mt-2'>
          <span className='text-yellow-400 text-sm'>{'★'.repeat(Math.round(video.avg_rating))}{'☆'.repeat(5 - Math.round(video.avg_rating))}</span>
          <span className='text-xs text-gray-400'>({video.rating_count})</span>
        </div>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full mt-2 inline-block ${
          video.level === 'introductory' ? 'bg-blue-100 text-blue-700' :
          video.level === 'intermediate' ? 'bg-amber-100 text-amber-700' :
          'bg-green-100 text-green-700'
        }`}>{video.level}</span>
      </div>
    </div>
  );
}

export default VideoCard;