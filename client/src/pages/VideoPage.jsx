import { useParams } from 'react-router-dom';

function VideoPage() {
  const { id } = useParams();
  return (
    <div className='max-w-3xl mx-auto px-4 py-8'>
      <h1 className='text-xl font-bold text-gray-800'>Video Page</h1>
      <p className='text-sm text-gray-500 mt-2'>Viewing video ID: {id}</p>
      <p className='text-sm text-gray-400 mt-4'>(Full video player and details coming soon.)</p>
    </div>
  );
}

export default VideoPage;