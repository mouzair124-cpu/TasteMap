import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import Avatar from '../components/ui/Avatar.jsx';

function timeAgo(timestamp) {
  const diff = Date.now() - new Date(timestamp).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function NotificationIcon({ type }) {
  if (type === 'like') return (
    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
      <svg className="w-3 h-3 text-red-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    </span>
  );
  if (type === 'comment') return (
    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
      <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
      </svg>
    </span>
  );
  return (
    <span className="w-5 h-5 flex items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
      <svg className="w-3 h-3 text-purple-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
      </svg>
    </span>
  );
}

function notificationMessage(type, actorName, postDishName) {
  if (type === 'like') return <><span className="font-semibold">{actorName}</span> liked your post{postDishName ? ` · ${postDishName}` : ''}</>;
  if (type === 'comment') return <><span className="font-semibold">{actorName}</span> commented on your post{postDishName ? ` · ${postDishName}` : ''}</>;
  return <><span className="font-semibold">{actorName}</span> mentioned you in a comment</>;
}

export default function Notifications() {
  const { state, dispatch } = useApp();
  const { currentUser, notifications, users, posts } = state;

  const myNotifications = currentUser
    ? [...notifications]
        .filter(n => n.recipientID === currentUser.id)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    : [];

  useEffect(() => {
    // Mark all as read when page is opened
    dispatch({ type: 'NOTIFICATIONS_MARK_ALL_READ' });
  }, []);

  if (!currentUser) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center text-gray-400">
        <p>Please <Link to="/login" className="text-accent font-semibold">log in</Link> to see your notifications.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Notifications</h1>
        {myNotifications.length > 0 && (
          <button
            onClick={() => dispatch({ type: 'NOTIFICATIONS_CLEAR' })}
            className="text-xs text-gray-400 hover:text-red-400 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {myNotifications.length === 0 ? (
        <div className="text-center text-gray-400 mt-16">
          <svg className="w-12 h-12 mx-auto mb-3 opacity-30" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <p className="text-sm">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-1">
          {myNotifications.map(notification => {
            const actor = users.find(u => u.id === notification.actorID);
            const post = posts.find(p => p.id === notification.postID);
            if (!actor) return null;
            return (
              <Link
                key={notification.id}
                to={`/post/${notification.postID}`}
                className={`flex items-start gap-3 p-3 rounded-xl transition-colors hover:bg-gray-50 dark:hover:bg-dark-border ${!notification.read ? 'bg-accent/5 dark:bg-accent/10' : ''}`}
              >
                <div className="relative shrink-0">
                  <Avatar src={actor.avatarUrl} alt={actor.displayName} size="sm" />
                  <span className="absolute -bottom-0.5 -right-0.5">
                    <NotificationIcon type={notification.type} />
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800 dark:text-gray-200 leading-snug">
                    {notificationMessage(notification.type, actor.displayName, post?.dishName)}
                  </p>
                  {notification.text && (
                    <p className="text-xs text-gray-400 mt-0.5 truncate">"{notification.text}"</p>
                  )}
                  <p className="text-xs text-gray-400 mt-0.5">{timeAgo(notification.timestamp)}</p>
                </div>
                {!notification.read && (
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0 mt-1.5" />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
