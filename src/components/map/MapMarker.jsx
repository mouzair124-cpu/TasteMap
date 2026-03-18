import React, { useMemo } from 'react';
import { Marker } from 'react-leaflet';
import L from 'leaflet';
import { getPriceColor } from '../../utils/formatters.js';
import MapPopup from './MapPopup.jsx';

export default function MapMarker({ post }) {
  const icon = useMemo(() => {
    const color = getPriceColor(post.pricePoint);
    return L.divIcon({
      className: '',
      html: `
        <div class="map-marker-wrap" style="position:relative;width:56px;height:56px;">
          <!-- Outer pulse rings -->
          <div class="map-marker-pulse" style="--pulse-color:${color};"></div>
          <div class="map-marker-pulse map-marker-pulse-2" style="--pulse-color:${color};"></div>
          <!-- Image circle -->
          <div class="map-marker-img" style="
            position:absolute;inset:0;
            border-radius:50%;
            border:3px solid ${color};
            overflow:hidden;
            box-shadow:0 4px 14px rgba(0,0,0,0.35);
            background:#fff;
          ">
            <img src="${post.imageUrl}"
              style="width:100%;height:100%;object-fit:cover;display:block;"
              onerror="this.style.display='none'"
            />
          </div>
          <!-- Pin point at bottom -->
          <div style="
            position:absolute;bottom:-7px;left:50%;transform:translateX(-50%);
            width:10px;height:10px;
            background:${color};
            border-radius:50% 50% 50% 0;
            transform:translateX(-50%) rotate(-45deg);
            box-shadow:0 2px 4px rgba(0,0,0,0.3);
          "></div>
        </div>`,
      iconSize: [56, 66],
      iconAnchor: [28, 66],
      popupAnchor: [0, -68],
    });
  }, [post.imageUrl, post.pricePoint]);

  return (
    <Marker position={[post.coordinates.lat, post.coordinates.lng]} icon={icon}>
      <MapPopup post={post} />
    </Marker>
  );
}
