import React from 'react';
import { Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import StarRating from '../ui/StarRating.jsx';
import PriceIndicator from '../ui/PriceIndicator.jsx';

export default function MapPopup({ post }) {
  const { state } = useApp();
  const author = state.users.find(u => u.id === post.authorID);

  return (
    <Popup minWidth={220} maxWidth={220}>
      <div className="w-[220px]" style={{ fontFamily: 'inherit' }}>
        {/* Hero image */}
        <div className="relative w-full h-36 overflow-hidden">
          <img
            src={post.imageUrl}
            alt={post.dishName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-2 left-3 right-3">
            <h3 className="font-bold text-white text-sm leading-tight drop-shadow">{post.dishName}</h3>
            <p className="text-white/80 text-[11px] mt-0.5">📍 {post.placeName}</p>
          </div>
          {post.mediaItems?.length > 1 && (
            <span className="absolute top-2 right-2 bg-black/50 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
              1/{post.mediaItems.length}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="px-3 py-2.5 space-y-2">
          <div className="flex items-center justify-between">
            <StarRating value={post.rating} readonly size="sm" />
            <PriceIndicator pricePoint={post.pricePoint} />
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2">{post.description}</p>
          <div className="flex items-center justify-between pt-1 border-t border-gray-100">
            <span className="text-[11px] text-gray-400">by {author?.displayName}</span>
            <a
              href={`/post/${post.id}`}
              className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
            >
              View post →
            </a>
          </div>
        </div>
      </div>
    </Popup>
  );
}
