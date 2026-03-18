import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from '../ui/StarRating.jsx';

export default function PostGridItem({ post }) {
  return (
    <Link to={`/post/${post.id}`} className="relative aspect-square overflow-hidden group bg-black">
      <img
        src={post.imageUrl}
        alt={post.dishName}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
        <div className="text-white text-center p-2">
          <div className="font-bold text-sm">{post.dishName}</div>
          <div className="flex justify-center mt-1">
            <StarRating value={post.rating} readonly size="sm" />
          </div>
        </div>
      </div>
      {/* Multi-media indicator */}
      {post.mediaItems?.length > 1 && (
        <div className="absolute top-2 right-2 flex items-center gap-0.5">
          {post.mediaItems.some(m => m.type === 'video') ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white drop-shadow" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white drop-shadow" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm4-4h12a2 2 0 012 2v12M6 2v16"/>
            </svg>
          )}
        </div>
      )}
      <div className="absolute bottom-2 left-2 flex items-center gap-2 text-white text-xs font-semibold drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          {post.likeIDs?.length ?? 0}
        </span>
        <span className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
          </svg>
          {post.comments?.length ?? 0}
        </span>
      </div>
    </Link>
  );
}
