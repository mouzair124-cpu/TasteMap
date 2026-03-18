import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import Avatar from '../ui/Avatar.jsx';
import StarRating from '../ui/StarRating.jsx';
import PriceIndicator from '../ui/PriceIndicator.jsx';
import LikeButton from '../post/LikeButton.jsx';
import MediaCarousel from '../ui/MediaCarousel.jsx';
import { formatTimestamp } from '../../utils/formatters.js';

export default function FoodCard({ post }) {
  const { state } = useApp();
  const navigate = useNavigate();
  const author = state.users.find(u => u.id === post.authorID);

  return (
    <article className="bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 border border-stone-100 dark:border-dark-border">
      {/* Author row */}
      <div className="flex items-center gap-3 px-4 py-3">
        <Avatar src={author?.avatarUrl} alt={author?.displayName} size="sm" />
        <div className="flex-1 min-w-0">
          <Link to={`/profile/${post.authorID}`} className="font-semibold text-sm text-gray-900 dark:text-gray-100 hover:text-accent transition-colors">
            {author?.displayName || 'Unknown'}
          </Link>
          <div className="flex items-center gap-1 mt-0.5">
            <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <p className="text-xs text-gray-400 truncate">{post.placeName} · {formatTimestamp(post.timestamp)}</p>
          </div>
        </div>
      </div>

      {/* Media */}
      {post.mediaItems?.length > 0 ? (
        <div className="relative">
          <MediaCarousel items={post.mediaItems} />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
          <Link to={`/post/${post.id}`} className="absolute inset-0 z-0" aria-label={post.dishName} />
        </div>
      ) : (
        <Link to={`/post/${post.id}`}>
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={post.imageUrl}
              alt={post.dishName}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
          </div>
        </Link>
      )}

      {/* Content */}
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StarRating value={post.rating} readonly size="sm" />
            <PriceIndicator pricePoint={post.pricePoint} />
          </div>
          <LikeButton post={post} />
        </div>
        <Link to={`/post/${post.id}`}>
          <h3 className="font-heading font-bold text-lg leading-tight text-gray-900 dark:text-gray-100 hover:text-accent transition-colors">{post.dishName}</h3>
        </Link>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">{post.description}</p>
        {post.hashtags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {post.hashtags.slice(0, 3).map(tag => (
              <span key={tag} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-accent dark:bg-amber-900/20 dark:text-amber-400">
                #{tag}
              </span>
            ))}
          </div>
        )}
        <Link to={`/post/${post.id}`} className="text-xs text-gray-400 hover:text-accent transition-colors pt-0.5 block">
          View {post.comments.length} comment{post.comments.length !== 1 ? 's' : ''}
        </Link>
      </div>
    </article>
  );
}
