import { useParams } from 'react-router-dom';

function Profile() {
  const { id } = useParams();
  return (
    <div className='max-w-xl mx-auto px-4 py-8'>
      <h1 className='text-xl font-bold text-gray-800'>Profile</h1>
      <p className='text-sm text-gray-500 mt-2'>Viewing profile ID: {id}</p>
    </div>
  );
}

export default Profile;