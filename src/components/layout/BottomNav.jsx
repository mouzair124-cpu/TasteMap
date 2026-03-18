import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';

export default function BottomNav() {
  const { state, dispatch } = useApp();
  const { currentUser } = state;
  const navigate = useNavigate();
  const unread = currentUser
    ? state.notifications.filter(n => n.recipientID === currentUser.id && !n.read).length
    : 0;

  function handleNewPost() {
    if (!currentUser) { navigate('/login'); return; }
    dispatch({ type: 'UI_OPEN_CREATE_POST' });
  }

  const linkClass = ({ isActive }) =>
    `flex flex-col items-center gap-0.5 py-2 px-4 text-[11px] font-semibold transition-colors ${isActive ? 'text-accent' : 'text-gray-400 dark:text-gray-500'}`;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-dark-card/90 backdrop-blur-lg border-t border-gray-200/60 dark:border-dark-border">
      <div className="flex justify-around items-center h-16">

        <NavLink to="/" end className={linkClass}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span>Feed</span>
        </NavLink>

        <NavLink to="/map" className={linkClass}>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span>Map</span>
        </NavLink>

        {/* FAB post button */}
        <button onClick={handleNewPost} className="flex flex-col items-center gap-0.5 py-2 px-2">
          <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent-light rounded-2xl flex items-center justify-center shadow-warm-btn -mt-4 transition-transform active:scale-95">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </div>
        </button>

        <NavLink to="/notifications" className={({ isActive }) => `relative flex flex-col items-center gap-0.5 py-2 px-4 text-[11px] font-semibold transition-colors ${isActive ? 'text-accent' : 'text-gray-400 dark:text-gray-500'}`}>
          <span className="relative">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </span>
          <span>Alerts</span>
        </NavLink>

        {currentUser ? (
          <NavLink to={`/profile/${currentUser.id}`} className={linkClass}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            <span>Profile</span>
          </NavLink>
        ) : (
          <NavLink to="/login" className={linkClass}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            <span>Login</span>
          </NavLink>
        )}

      </div>
    </nav>
  );
}
