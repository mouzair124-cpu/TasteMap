import React from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

export default function LikeButton({ post }) {
  const { state, dispatch } = useApp();
  const { currentUser } = state;
  const navigate = useNavigate();
  const liked = currentUser ? post.likeIDs.includes(currentUser.id) : false;

  function handleLike() {
    if (!currentUser) { navigate('/login'); return; }
    const isLiking = !liked;
    dispatch({ type: 'POSTS_LIKE_TOGGLE', payload: { postId: post.id, userId: currentUser.id } });
    // Notify post author when liking (not unliking), and only if it's not their own post
    if (isLiking && post.authorID !== currentUser.id) {
      dispatch({
        type: 'NOTIFICATIONS_ADD',
        payload: {
          id: uuidv4(),
          type: 'like',
          recipientID: post.authorID,
          actorID: currentUser.id,
          postID: post.id,
          read: false,
          timestamp: new Date().toISOString(),
        },
      });
    }
  }

  return (
    <button
      onClick={handleLike}
      className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${liked ? 'text-red-500' : 'text-gray-500 dark:text-gray-400 hover:text-red-400'}`}
    >
      <span className="text-base">{liked ? '❤️' : '🤍'}</span>
      <span>{post.likeIDs.length}</span>
    </button>
  );
}
