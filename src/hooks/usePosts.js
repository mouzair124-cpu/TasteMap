import { useApp } from '../context/AppContext.jsx';

export function usePosts() {
  const { state } = useApp();

  function getFeedPosts() {
    return [...state.posts].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  function getPostsByUser(userId) {
    return state.posts
      .filter(p => p.authorID === userId)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  function getPostById(postId) {
    return state.posts.find(p => p.id === postId) || null;
  }

  function getUserById(userId) {
    return state.users.find(u => u.id === userId) || null;
  }

  return { getFeedPosts, getPostsByUser, getPostById, getUserById, posts: state.posts, users: state.users };
}
