import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { usePosts } from '../hooks/usePosts.js';
import MapMarker from '../components/map/MapMarker.jsx';

export default function MapView() {
  const { getFeedPosts } = usePosts();
  const posts = getFeedPosts();

  return (
    <div className="h-[calc(100vh-64px)] w-full">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
        zoomAnimation={true}
        fadeAnimation={true}
        markerZoomAnimation={true}
        zoomSnap={0.5}
        zoomDelta={0.5}
      >
        {/* CartoDB Voyager — English labels everywhere, vibrant, modern */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={19}
        />
        {posts.map(post => (
          <MapMarker key={post.id} post={post} />
        ))}
      </MapContainer>
    </div>
  );
}
