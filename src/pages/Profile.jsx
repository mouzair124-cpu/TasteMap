import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { usePosts } from '../hooks/usePosts.js';
import { useApp } from '../context/AppContext.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import Button from '../components/ui/Button.jsx';
import PostGridItem from '../components/cards/PostGridItem.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import EditProfileModal from '../components/modals/EditProfileModal.jsx';

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function Profile() {
  const { id } = useParams();
  const { state, dispatch } = useApp();
  const { getPostsByUser } = usePosts();
  const navigate = useNavigate();
  const { currentUser, users } = state;

  const profileUser = users.find(u => u.id === id);
  const posts = getPostsByUser(id);
  const isOwnProfile = currentUser?.id === id;
  const isFollowing = currentUser?.followingIDs?.includes(id);
  const [editOpen, setEditOpen] = useState(false);

  if (!profileUser) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">User not found</p>
      </div>
    );
  }

  function handleFollow() {
    if (!currentUser) { navigate('/login'); return; }
    dispatch({
      type: 'USERS_FOLLOW_TOGGLE',
      payload: { currentUserId: currentUser.id, targetUserId: id },
    });
  }

  // Get latest follower/following counts from state (not cached currentUser)
  const liveProfileUser = users.find(u => u.id === id);
  const followerCount = liveProfileUser?.followerIDs?.length || 0;
  const followingCount = liveProfileUser?.followingIDs?.length || 0;

  const mapCenter = posts.length > 0
    ? [posts[0].coordinates.lat, posts[0].coordinates.lng]
    : [20, 0];

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-6">
      {/* Profile header */}
      <div className="relative bg-white dark:bg-dark-card border-b border-gray-100 dark:border-dark-border px-4 py-6">
        {/* Gear icon — own profile only */}
        {isOwnProfile && (
          <button
            onClick={() => setEditOpen(true)}
            className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-bg transition-colors"
            aria-label="Edit profile"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>
        )}

        <div className="flex items-start gap-4">
          <Avatar src={profileUser.avatarUrl} alt={profileUser.displayName} size="xl" />
          <div className="flex-1 min-w-0 pr-8">
            <h1 className="text-xl font-heading font-bold text-gray-900 dark:text-gray-100">{profileUser.displayName}</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">@{profileUser.username}</p>
            {profileUser.bio && <p className="text-gray-700 dark:text-gray-300 text-sm mt-2 leading-relaxed">{profileUser.bio}</p>}

            {/* Social links */}
            {(profileUser.instagram || profileUser.tiktok) && (
              <div className="flex flex-wrap gap-3 mt-2">
                {profileUser.instagram && (
                  <span className="flex items-center gap-1.5 text-xs text-pink-500 font-medium">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                    </svg>
                    {profileUser.instagram}
                  </span>
                )}
                {profileUser.tiktok && (
                  <span className="flex items-center gap-1.5 text-xs text-gray-800 dark:text-gray-200 font-medium">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.19 8.19 0 0 0 4.79 1.52V6.76a4.85 4.85 0 0 1-1.02-.07z"/>
                    </svg>
                    {profileUser.tiktok}
                  </span>
                )}
              </div>
            )}

            <div className="flex gap-4 mt-3 text-sm">
              <span><strong className="text-gray-900 dark:text-gray-100">{posts.length}</strong> <span className="text-gray-500">posts</span></span>
              <span><strong className="text-gray-900 dark:text-gray-100">{followerCount}</strong> <span className="text-gray-500">followers</span></span>
              <span><strong className="text-gray-900 dark:text-gray-100">{followingCount}</strong> <span className="text-gray-500">following</span></span>
            </div>
          </div>
        </div>
        {!isOwnProfile && (
          <div className="mt-4">
            <Button
              variant={isFollowing ? 'secondary' : 'primary'}
              onClick={handleFollow}
              className="w-full"
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </Button>
          </div>
        )}
      </div>

      <EditProfileModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        user={liveProfileUser}
      />

      {/* Map of user's posts */}
      {posts.length > 0 && (
        <div className="mx-4 mt-4 rounded-2xl overflow-hidden border border-gray-100 dark:border-dark-border" style={{ height: '200px', isolation: 'isolate' }}>
          <MapContainer
            center={mapCenter}
            zoom={posts.length === 1 ? 10 : 2}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={false}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {posts.map(post => (
              <Marker
                key={post.id}
                position={[post.coordinates.lat, post.coordinates.lng]}
                icon={defaultIcon}
              >
                <Popup>
                  <span className="font-medium">{post.dishName}</span><br />
                  <span className="text-xs text-gray-500">{post.placeName}</span>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      )}

      {/* Post grid */}
      <div className="mt-4 px-4">
        {posts.length === 0 ? (
          <EmptyState
            icon="📷"
            title="No posts yet"
            description={isOwnProfile ? "Share your first food experience!" : `${profileUser.displayName} hasn't posted yet.`}
          />
        ) : (
          <div className="grid grid-cols-3 gap-0.5">
            {posts.map(post => (
              <PostGridItem key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
