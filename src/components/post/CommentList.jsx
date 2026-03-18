import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import Avatar from '../ui/Avatar.jsx';
import { formatTimestamp } from '../../utils/formatters.js';

export default function CommentList({ comments }) {
  const { state } = useApp();

  if (!comments.length) return <p className="text-sm text-gray-400 py-2">No comments yet. Be the first!</p>;

  return (
    <div className="space-y-3">
      {comments.map(comment => {
        const author = state.users.find(u => u.id === comment.authorID);
        return (
          <div key={comment.id} className="flex gap-3">
            <Avatar src={author?.avatarUrl} alt={author?.displayName} size="sm" />
            <div className="flex-1">
              <div className="flex items-baseline gap-2">
                <Link to={`/profile/${comment.authorID}`} className="font-semibold text-sm text-gray-900 dark:text-gray-100 hover:text-accent">
                  {author?.displayName || 'Unknown'}
                </Link>
                <span className="text-xs text-gray-400">{formatTimestamp(comment.timestamp)}</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{comment.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
