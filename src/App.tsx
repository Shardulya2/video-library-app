import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import { VideoLibraryHome } from "./components/VideoLibraryHome";
import { UserRegister } from './components/UserRegister';
import { UserLogin } from './components/UserLogin';
import { UserDashBoard } from './components/UserDashboard';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { AddVideo } from './components/AddVideo';
import { EditVideo } from './components/EditVideo';
import { DeleteVideo } from './components/DeleteVideo';

function App() {
  return (
    <div className="container-fluid">

      <BrowserRouter>

        {/* Header */}
        <header className='bg-dark text-white p-3'>
          <h1 className='text-center m-0'>
            <Link to="/" className='text-white text-decoration-none'>
              🎬 Video Library
            </Link>
          </h1>
        </header>

        {/* Routes */}
        <section>
          <Routes>
            <Route path='/' element={<VideoLibraryHome />} />
            <Route path='user-register' element={<UserRegister />} />
            <Route path='user-login' element={<UserLogin />} />
            <Route path='user-dashboard' element={<UserDashBoard />} />
            <Route path='admin-login' element={<AdminLogin />} />
            <Route path='admin-dashboard' element={<AdminDashboard />} />
            <Route path='add-video' element={<AddVideo />} />
            <Route path='edit-video/:id' element={<EditVideo />} />
            <Route path='delete-video/:id' element={<DeleteVideo />} />
          </Routes>
        </section>

      </BrowserRouter>

    </div>
  );
}

export default App;