import React from 'react';
import { usePosts } from '../hooks/usePosts.js';
import FoodCard from '../components/cards/FoodCard.jsx';
import PageWrapper from '../components/layout/PageWrapper.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

export default function Feed() {
  const { getFeedPosts } = usePosts();
  const posts = getFeedPosts();

  if (!posts.length) {
    return (
      <PageWrapper>
        <EmptyState
          icon="🍽️"
          title="No posts yet"
          description="Be the first to share a food experience!"
        />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="space-y-6">
        {posts.map(post => (
          <FoodCard key={post.id} post={post} />
        ))}
      </div>
    </PageWrapper>
  );
}
