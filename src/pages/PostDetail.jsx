import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../hooks/usePosts.js';
import { useApp } from '../context/AppContext.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import StarRating from '../components/ui/StarRating.jsx';
import PriceIndicator from '../components/ui/PriceIndicator.jsx';
import LikeButton from '../components/post/LikeButton.jsx';
import CommentList from '../components/post/CommentList.jsx';
import CommentForm from '../components/post/CommentForm.jsx';
import PageWrapper from '../components/layout/PageWrapper.jsx';
import MediaCarousel from '../components/ui/MediaCarousel.jsx';
import { formatTimestamp } from '../utils/formatters.js';

export default function PostDetail() {
  const { id } = useParams();
  const { getPostById } = usePosts();
  const { state } = useApp();
  const navigate = useNavigate();
  const post = getPostById(id);

  if (!post) {
    return (
      <PageWrapper>
        <div className="text-center py-16">
          <p className="text-gray-500">Post not found</p>
          <button onClick={() => navigate('/')} className="mt-4 text-accent hover:underline">← Back to Feed</button>
        </div>
      </PageWrapper>
    );
  }

  const author = state.users.find(u => u.id === post.authorID);

  return (
    <PageWrapper>
      <div className="bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-dark-border">
        {/* Author row */}
        <div className="flex items-center gap-3 px-4 py-3">
          <Avatar src={author?.avatarUrl} alt={author?.displayName} size="sm" />
          <div className="flex-1">
            <Link to={`/profile/${post.authorID}`} className="font-semibold text-gray-900 dark:text-gray-100 hover:text-accent">
              {author?.displayName || 'Unknown'}
            </Link>
            <p className="text-xs text-gray-400">{post.placeName} · {formatTimestamp(post.timestamp)}</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">← Back</button>
        </div>

        {/* Media */}
        {post.mediaItems?.length > 0 ? (
          <MediaCarousel items={post.mediaItems} />
        ) : (
          <img src={post.imageUrl} alt={post.dishName} className="w-full aspect-square object-cover" />
        )}

        {/* Content */}
        <div className="px-4 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <StarRating value={post.rating} readonly />
              <PriceIndicator pricePoint={post.pricePoint} />
            </div>
            <LikeButton post={post} />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{post.dishName}</h1>
          <p className="text-gray-600 dark:text-gray-300">{post.description}</p>

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>📍</span>
            <span>{post.placeName}</span>
          </div>
        </div>

        {/* Comments */}
        <div className="px-4 py-4 border-t border-gray-100 dark:border-dark-border space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-gray-100">Comments ({post.comments.length})</h2>
          <CommentList comments={post.comments} />
          <CommentForm postId={post.id} />
        </div>
      </div>
    </PageWrapper>
  );
}
