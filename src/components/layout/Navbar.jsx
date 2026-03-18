import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import Avatar from '../ui/Avatar.jsx';
import Button from '../ui/Button.jsx';

export default function Navbar() {
  const { state, dispatch } = useApp();
  const { currentUser } = state;
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleNewPost() {
    if (!currentUser) { navigate('/login'); return; }
    dispatch({ type: 'UI_OPEN_CREATE_POST' });
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 h-16 bg-white/90 dark:bg-dark-card/90 backdrop-blur-lg border-b border-gray-200/60 dark:border-dark-border">
      <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-light flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11l19-9-9 19-2-8-8-2z"/>
            </svg>
          </div>
          <span className="font-heading font-bold text-xl text-gray-900 dark:text-gray-100 tracking-tight">
            Taste<span className="text-accent-light">map</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={({ isActive }) => `px-4 py-2 rounded-lg font-medium text-sm transition-colors ${isActive ? 'text-accent' : 'text-gray-600 dark:text-gray-300 hover:text-accent'}`}>
            Feed
          </NavLink>
          <NavLink to="/map" className={({ isActive }) => `px-4 py-2 rounded-lg font-medium text-sm transition-colors ${isActive ? 'text-accent' : 'text-gray-600 dark:text-gray-300 hover:text-accent'}`}>
            Map
          </NavLink>
          <NavLink to="/search" className={({ isActive }) => `p-2 rounded-lg transition-colors ${isActive ? 'text-accent' : 'text-gray-600 dark:text-gray-300 hover:text-accent'}`} aria-label="Search">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </NavLink>
          {currentUser && (() => {
            const unread = state.notifications.filter(n => n.recipientID === currentUser.id && !n.read).length;
            return (
              <NavLink to="/notifications" className={({ isActive }) => `relative p-2 rounded-lg transition-colors ${isActive ? 'text-accent' : 'text-gray-600 dark:text-gray-300 hover:text-accent'}`} aria-label="Notifications">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                {unread > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </NavLink>
            );
          })()}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={() => dispatch({ type: 'UI_TOGGLE_DARK_MODE' })}
            className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-bg transition-colors"
            aria-label="Toggle dark mode"
          >
            {state.darkMode ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>

          {currentUser ? (
            <>
              <Button variant="primary" onClick={handleNewPost} className="hidden md:flex">
                + New Post
              </Button>
              <Link to={`/profile/${currentUser.id}`}>
                <Avatar src={currentUser.avatarUrl} alt={currentUser.displayName} size="sm" />
              </Link>
            </>
          ) : (
            <div className="hidden md:flex gap-2">
              <Button variant="secondary" onClick={() => navigate('/login')}>Login</Button>
              <Button variant="primary" onClick={() => navigate('/signup')}>Sign Up</Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
