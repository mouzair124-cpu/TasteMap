import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import Avatar from '../components/ui/Avatar.jsx';

const TABS = ['All', 'Users', 'Restaurants', 'Hashtags'];

function extractHashtags(text) {
  return (text?.match(/#\w+/g) || []).map(t => t.toLowerCase());
}

export default function Search() {
  const { state } = useApp();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All');

  const q = query.trim().toLowerCase();

  const allHashtags = useMemo(() => {
    const map = {};
    state.posts.forEach(post => {
      extractHashtags(post.description).forEach(tag => {
        map[tag] = (map[tag] || 0) + 1;
      });
    });
    return Object.entries(map).map(([tag, count]) => ({ tag, count }));
  }, [state.posts]);

  const allRestaurants = useMemo(() => {
    const map = {};
    state.posts.forEach(post => {
      if (!post.placeName) return;
      const key = post.placeName.toLowerCase();
      if (!map[key]) map[key] = { placeName: post.placeName, count: 0 };
      map[key].count++;
    });
    return Object.values(map);
  }, [state.posts]);

  const filteredUsers = useMemo(() => {
    if (!q) return state.users;
    return state.users.filter(u =>
      u.displayName.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q)
    );
  }, [q, state.users]);

  const filteredRestaurants = useMemo(() => {
    if (!q) return allRestaurants;
    return allRestaurants.filter(r => r.placeName.toLowerCase().includes(q));
  }, [q, allRestaurants]);

  const filteredHashtags = useMemo(() => {
    const search = q.startsWith('#') ? q.slice(1) : q;
    if (!search) return allHashtags;
    return allHashtags.filter(h => h.tag.slice(1).includes(search));
  }, [q, allHashtags]);

  const showUsers = tab === 'All' || tab === 'Users';
  const showRestaurants = tab === 'All' || tab === 'Restaurants';
  const showHashtags = tab === 'All' || tab === 'Hashtags';

  const hasResults =
    (showUsers && filteredUsers.length > 0) ||
    (showRestaurants && filteredRestaurants.length > 0) ||
    (showHashtags && filteredHashtags.length > 0);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Search input */}
      <div className="relative mb-4">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          autoFocus
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search users, restaurants, #hashtags…"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent text-sm"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              tab === t
                ? 'bg-accent text-white'
                : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-border'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Results */}
      {!hasResults && (
        <p className="text-center text-gray-400 mt-12 text-sm">
          {q ? `No results for "${query}"` : 'Start typing to search'}
        </p>
      )}

      {/* Users */}
      {showUsers && filteredUsers.length > 0 && (
        <section className="mb-6">
          {tab === 'All' && <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Users</h2>}
          <div className="space-y-2">
            {filteredUsers.map(user => (
              <Link
                key={user.id}
                to={`/profile/${user.id}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-card hover:bg-gray-50 dark:hover:bg-dark-border transition-colors"
              >
                <Avatar src={user.avatarUrl} alt={user.displayName} size="sm" />
                <div>
                  <div className="font-medium text-sm text-gray-900 dark:text-gray-100">{user.displayName}</div>
                  <div className="text-xs text-gray-400">@{user.username}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Restaurants */}
      {showRestaurants && filteredRestaurants.length > 0 && (
        <section className="mb-6">
          {tab === 'All' && <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Restaurants & Places</h2>}
          <div className="space-y-2">
            {filteredRestaurants.map(r => (
              <Link
                key={r.placeName}
                to={`/?place=${encodeURIComponent(r.placeName)}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-card hover:bg-gray-50 dark:hover:bg-dark-border transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-sm text-gray-900 dark:text-gray-100">{r.placeName}</div>
                  <div className="text-xs text-gray-400">{r.count} {r.count === 1 ? 'post' : 'posts'}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Hashtags */}
      {showHashtags && filteredHashtags.length > 0 && (
        <section className="mb-6">
          {tab === 'All' && <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Hashtags</h2>}
          <div className="space-y-2">
            {filteredHashtags.map(h => (
              <div
                key={h.tag}
                className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-dark-card"
              >
                <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 font-bold text-accent text-sm">
                  #
                </div>
                <div>
                  <div className="font-medium text-sm text-gray-900 dark:text-gray-100">{h.tag}</div>
                  <div className="text-xs text-gray-400">{h.count} {h.count === 1 ? 'post' : 'posts'}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
