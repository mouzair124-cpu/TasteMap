import React, { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import Avatar from '../ui/Avatar.jsx';

export default function CommentForm({ postId }) {
  const { state, dispatch } = useApp();
  const { currentUser } = state;
  const navigate = useNavigate();
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!currentUser) { navigate('/login'); return; }
    if (!text.trim()) return;
    const trimmed = text.trim();
    const post = state.posts.find(p => p.id === postId);
    dispatch({
      type: 'POSTS_ADD_COMMENT',
      payload: {
        postId,
        comment: { id: uuidv4(), authorID: currentUser.id, text: trimmed, timestamp: new Date().toISOString() },
      },
    });
    // Notify post author (if not their own comment)
    if (post && post.authorID !== currentUser.id) {
      dispatch({
        type: 'NOTIFICATIONS_ADD',
        payload: {
          id: uuidv4(),
          type: 'comment',
          recipientID: post.authorID,
          actorID: currentUser.id,
          postID: postId,
          text: trimmed,
          read: false,
          timestamp: new Date().toISOString(),
        },
      });
    }
    // Notify mentioned users (@username)
    const mentions = trimmed.match(/@(\w+)/g) || [];
    mentions.forEach(mention => {
      const username = mention.slice(1).toLowerCase();
      const mentioned = state.users.find(u => u.username.toLowerCase() === username);
      if (mentioned && mentioned.id !== currentUser.id) {
        dispatch({
          type: 'NOTIFICATIONS_ADD',
          payload: {
            id: uuidv4(),
            type: 'mention',
            recipientID: mentioned.id,
            actorID: currentUser.id,
            postID: postId,
            text: trimmed,
            read: false,
            timestamp: new Date().toISOString(),
          },
        });
      }
    });
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      {currentUser && <Avatar src={currentUser.avatarUrl} alt={currentUser.displayName} size="sm" />}
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={currentUser ? 'Add a comment...' : 'Login to comment'}
        disabled={!currentUser}
        className="flex-1 px-3 py-2 text-sm border border-gray-200 dark:border-dark-border rounded-full bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
      />
      {text.trim() && (
        <button type="submit" className="text-accent font-semibold text-sm hover:text-orange-600">
          Post
        </button>
      )}
    </form>
  );
}
