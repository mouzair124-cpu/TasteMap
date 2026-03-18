export async function searchLocation(query, signal) {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5`;
  const response = await fetch(url, {
    signal,
    headers: { 'Accept-Language': 'en' },
  });
  if (!response.ok) throw new Error('Nominatim request failed');
  const data = await response.json();
  return data.map(item => ({
    displayName: item.display_name,
    placeName: item.display_name.split(',').slice(0, 2).join(',').trim(),
    lat: parseFloat(item.lat),
    lng: parseFloat(item.lon),
  }));
}
