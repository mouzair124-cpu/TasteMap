import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext.jsx';
import Navbar from './components/layout/Navbar.jsx';
import BottomNav from './components/layout/BottomNav.jsx';
import Toast from './components/ui/Toast.jsx';
import CreatePostModal from './components/modals/CreatePostModal.jsx';
import Feed from './pages/Feed.jsx';
import MapView from './pages/MapView.jsx';
import Profile from './pages/Profile.jsx';
import PostDetail from './pages/PostDetail.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Search from './pages/Search.jsx';
import Notifications from './pages/Notifications.jsx';

function ProtectedRoute({ children }) {
  const { state } = useApp();
  return state.currentUser ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-gray-100">
        <Navbar />
        <div className="pt-16 pb-16 md:pb-0">
          <Routes>
            <Route path="/" element={<Feed />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/search" element={<Search />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <BottomNav />
        <Toast />
        <CreatePostModal />
      </div>
    </BrowserRouter>
  );
}
