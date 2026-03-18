import React, { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import { v4 as uuidv4 } from 'uuid';
import { useApp } from '../../context/AppContext.jsx';
import Modal from './Modal.jsx';
import Button from '../ui/Button.jsx';
import Input from '../ui/Input.jsx';
import Textarea from '../ui/Textarea.jsx';
import StarRating from '../ui/StarRating.jsx';
import LocationSearch from '../map/LocationSearch.jsx';
import { validatePost } from '../../utils/validators.js';
import { STORAGE_KEYS } from '../../utils/storage.js';
import { PRICE_RANGES } from '../../utils/formatters.js';

const IMAGE_MAX = 2 * 1024 * 1024;       // 2 MB per image
const VIDEO_MAX = 30 * 1024 * 1024;      // 30 MB for video
const MAX_IMAGES = 10;

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function CreatePostModal() {
  const { state, dispatch } = useApp();
  const { isCreatePostOpen, currentUser } = state;
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    dishName: '',
    description: '',
    rating: 0,
    pricePoint: '',
    mediaItems: [],   // [{ type: 'image'|'video', url: string }]
    coordinates: null,
    placeName: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleClose() {
    dispatch({ type: 'UI_CLOSE_CREATE_POST' });
  }

  function handleMediaChange(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const mediaError = [];
    const toLoad = [];

    for (const file of files) {
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');
      if (!isVideo && !isImage) continue;
      if (isVideo && file.size > VIDEO_MAX) { mediaError.push(`${file.name} exceeds 30 MB`); continue; }
      if (isImage && file.size > IMAGE_MAX) { mediaError.push(`${file.name} exceeds 2 MB`); continue; }
      // Only one video allowed
      if (isVideo && form.mediaItems.some(m => m.type === 'video')) {
        mediaError.push('Only one video per post');
        continue;
      }
      toLoad.push({ file, type: isVideo ? 'video' : 'image' });
    }

    if (mediaError.length) {
      setErrors(prev => ({ ...prev, media: mediaError.join('. ') }));
    } else {
      setErrors(prev => ({ ...prev, media: null }));
    }

    toLoad.forEach(({ file, type }) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm(prev => {
          const current = prev.mediaItems;
          if (current.length >= MAX_IMAGES + 1) return prev; // cap
          return { ...prev, mediaItems: [...current, { type, url: ev.target.result }] };
        });
      };
      reader.readAsDataURL(file);
    });

    // Reset input so same files can be re-added after removal
    e.target.value = '';
  }

  function removeMedia(idx) {
    setForm(prev => ({ ...prev, mediaItems: prev.mediaItems.filter((_, i) => i !== idx) }));
  }

  function handleLocationSelect(result) {
    setForm(prev => ({
      ...prev,
      coordinates: { lat: result.lat, lng: result.lng },
      placeName: result.placeName,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validatePost(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 300));
    const firstImage = form.mediaItems.find(m => m.type === 'image');
    const newPost = {
      id: uuidv4(),
      authorID: currentUser.id,
      imageUrl: firstImage?.url || `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80`,
      mediaItems: form.mediaItems.length > 0 ? form.mediaItems : null,
      dishName: form.dishName,
      description: form.description,
      rating: form.rating,
      pricePoint: form.pricePoint,
      coordinates: form.coordinates,
      placeName: form.placeName,
      timestamp: new Date().toISOString(),
      likeIDs: [],
      comments: [],
    };
    dispatch({ type: 'POSTS_CREATE', payload: newPost });
    dispatch({ type: 'UI_SHOW_TOAST', payload: { text: 'Post created! 🎉', type: 'success' } });
    localStorage.removeItem(STORAGE_KEYS.POST_DRAFT);
    setForm({ dishName: '', description: '', rating: 0, pricePoint: '', mediaItems: [], coordinates: null, placeName: '' });
    setErrors({});
    setSubmitting(false);
    handleClose();
  }

  return (
    <Modal isOpen={isCreatePostOpen} onClose={handleClose} title="Share a Food Experience" size="lg">
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {/* Media upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Photos / Video
            <span className="ml-1 text-xs font-normal text-gray-400">(up to {MAX_IMAGES} images + 1 video)</span>
          </label>

          {/* Previews */}
          {form.mediaItems.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 mb-2">
              {form.mediaItems.map((item, i) => (
                <div key={i} className="relative shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-gray-200 dark:border-dark-border">
                  {item.type === 'video' ? (
                    <video src={item.url} className="w-full h-full object-cover" muted />
                  ) : (
                    <img src={item.url} alt="" className="w-full h-full object-cover" />
                  )}
                  {item.type === 'video' && (
                    <span className="absolute bottom-0 left-0 right-0 text-center text-[10px] bg-black/50 text-white py-0.5">VIDEO</span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeMedia(i)}
                    className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/60 text-white text-xs flex items-center justify-center leading-none hover:bg-red-500 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Upload area */}
          <div
            onClick={() => fileRef.current?.click()}
            className="flex items-center justify-center gap-3 border-2 border-dashed border-gray-300 dark:border-dark-border rounded-xl p-4 cursor-pointer hover:border-accent transition-colors"
          >
            <span className="text-2xl">📷</span>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <span className="text-accent font-medium">Click to add</span> photos or a video
              <p className="text-xs mt-0.5">Images max 2 MB · Video max 30 MB</p>
            </div>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*,video/*"
            multiple
            className="hidden"
            onChange={handleMediaChange}
          />
          {errors.media && <p className="mt-1 text-sm text-red-500">{errors.media}</p>}
        </div>

        <Input
          label="Dish Name"
          value={form.dishName}
          onChange={e => setForm(p => ({ ...p, dishName: e.target.value }))}
          placeholder="e.g. Tonkotsu Ramen"
          error={errors.dishName}
        />

        <Textarea
          label="Description"
          value={form.description}
          onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
          placeholder="Describe the dish..."
          rows={3}
          error={errors.description}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Rating</label>
            <StarRating value={form.rating} onChange={r => setForm(p => ({ ...p, rating: r }))} />
            {errors.rating && <p className="mt-1 text-sm text-red-500">{errors.rating}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price per person</label>
            <div className="flex flex-wrap gap-2">
              {PRICE_RANGES.map(({ label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, pricePoint: label }))}
                  className={`px-3 py-1.5 rounded-lg border font-medium text-sm transition-colors ${form.pricePoint === label ? 'border-accent bg-accent/10 text-accent' : 'border-gray-300 dark:border-dark-border text-gray-600 dark:text-gray-400 hover:border-accent'}`}
                >
                  {label}
                </button>
              ))}
            </div>
            {errors.pricePoint && <p className="mt-1 text-sm text-red-500">{errors.pricePoint}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location</label>
          <LocationSearch onSelect={handleLocationSelect} placeholder="Search for restaurant location..." />
          {errors.coordinates && <p className="mt-1 text-sm text-red-500">{errors.coordinates}</p>}
          {form.coordinates && (
            <div className="mt-2 rounded-lg overflow-hidden" style={{ height: '150px' }}>
              <MapContainer
                center={[form.coordinates.lat, form.coordinates.lng]}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={false}
                zoomControl={false}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[form.coordinates.lat, form.coordinates.lng]} icon={defaultIcon} />
              </MapContainer>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={handleClose} className="flex-1">Cancel</Button>
          <Button type="submit" variant="primary" disabled={submitting} className="flex-1">
            {submitting ? 'Sharing...' : 'Share Post'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
