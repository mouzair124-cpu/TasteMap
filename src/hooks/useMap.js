import { useState } from 'react';

export function useMap() {
  const [mapCenter, setMapCenter] = useState([20, 0]);
  const [mapZoom, setMapZoom] = useState(2);

  function flyTo(lat, lng, zoom = 13) {
    setMapCenter([lat, lng]);
    setMapZoom(zoom);
  }

  return { mapCenter, mapZoom, flyTo };
}
