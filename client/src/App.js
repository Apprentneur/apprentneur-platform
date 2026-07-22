import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar     from './components/Navbar';
import Feed       from './pages/Feed';
import VideoPage  from './pages/VideoPage';
import Upload     from './pages/Upload';
import Profile    from './pages/Profile';
import Login      from './pages/Login';
import Register   from './pages/Register';
import StaffQueue from './pages/StaffQueue';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/'           element={<Feed />} />
        <Route path='/video/:id'  element={<VideoPage />} />
        <Route path='/upload'     element={<Upload />} />
        <Route path='/profile/:id' element={<Profile />} />
        <Route path='/login'      element={<Login />} />
        <Route path='/register'   element={<Register />} />
        <Route path='/staff'      element={<StaffQueue />} />
      </Routes>
    </Router>
  );
}

export default App;