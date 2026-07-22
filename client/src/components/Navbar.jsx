import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className='bg-white shadow-sm px-6 py-4 flex items-center justify-between'>
      <Link to='/' className='text-lg font-bold text-teal-600'>Apprentneur</Link>
      <div className='flex gap-4 text-sm font-medium text-gray-600'>
        <Link to='/' className='hover:text-teal-600'>Feed</Link>
        <Link to='/upload' className='hover:text-teal-600'>Upload</Link>
        <Link to='/staff' className='hover:text-teal-600'>Staff</Link>
        <Link to='/login' className='hover:text-teal-600'>Login</Link>
        <Link to='/register' className='hover:text-teal-600'>Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;