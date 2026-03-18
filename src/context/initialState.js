import { seedUsers, seedPosts } from '../data/mockData.js';
import { STORAGE_KEYS } from '../utils/storage.js';

function loadFromStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    if (item === null) return fallback;
    return JSON.parse(item);
  } catch {
    return fallback;
  }
}

function mergePostsWithStorage(seedPosts, storedPosts) {
  if (!storedPosts || storedPosts.length === 0) return seedPosts;
  const storedMap = new Map(storedPosts.map(p => [p.id, p]));
  const merged = seedPosts.map(seed => storedMap.has(seed.id) ? storedMap.get(seed.id) : seed);
  storedPosts.forEach(p => {
    if (!merged.find(m => m.id === p.id)) merged.push(p);
  });
  return merged;
}

function mergeUsersWithStorage(seedUsers, storedUsers) {
  if (!storedUsers || storedUsers.length === 0) return seedUsers;
  const storedMap = new Map(storedUsers.map(u => [u.id, u]));
  const merged = seedUsers.map(seed => storedMap.has(seed.id) ? storedMap.get(seed.id) : seed);
  storedUsers.forEach(u => {
    if (!merged.find(m => m.id === u.id)) merged.push(u);
  });
  return merged;
}

const storedPosts = loadFromStorage(STORAGE_KEYS.POSTS, null);
const storedUsers = loadFromStorage(STORAGE_KEYS.USERS, null);
const storedCurrentUser = loadFromStorage(STORAGE_KEYS.CURRENT_USER, null);
const storedDarkMode = loadFromStorage(STORAGE_KEYS.DARK_MODE, false);
const storedNotifications = loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, []);

export const initialState = {
  currentUser: storedCurrentUser,
  isAuthLoading: false,
  users: mergeUsersWithStorage(seedUsers, storedUsers),
  posts: mergePostsWithStorage(seedPosts, storedPosts),
  darkMode: storedDarkMode,
  toastMessage: null,
  isCreatePostOpen: false,
  notifications: storedNotifications,
};
