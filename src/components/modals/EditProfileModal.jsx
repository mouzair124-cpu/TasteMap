import React, { useState } from 'react';
import Modal from './Modal.jsx';
import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';
import { useApp } from '../../context/AppContext.jsx';

const InstagramIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.19 8.19 0 0 0 4.79 1.52V6.76a4.85 4.85 0 0 1-1.02-.07z"/>
  </svg>
);

export default function EditProfileModal({ isOpen, onClose, user }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState({
    displayName: user?.displayName || '',
    username: user?.username || '',
    bio: user?.bio || '',
    instagram: user?.instagram || '',
    tiktok: user?.tiktok || '',
  });
  const [errors, setErrors] = useState({});

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  }

  function validate() {
    const errs = {};
    if (!form.displayName.trim()) errs.displayName = 'Display name is required';
    if (!form.username.trim()) errs.username = 'Username is required';
    if (/\s/.test(form.username)) errs.username = 'Username cannot contain spaces';
    return errs;
  }

  function handleSave(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const updates = {
      displayName: form.displayName.trim(),
      username: form.username.trim().toLowerCase(),
      bio: form.bio.trim(),
      instagram: form.instagram.trim(),
      tiktok: form.tiktok.trim(),
    };

    dispatch({ type: 'USERS_UPDATE_PROFILE', payload: { userId: user.id, updates } });
    dispatch({ type: 'UI_SHOW_TOAST', payload: { text: 'Profile updated', type: 'success' } });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Profile" size="sm">
      <form onSubmit={handleSave} className="px-6 py-5 space-y-5">

        {/* Avatar preview */}
        <div className="flex flex-col items-center gap-2 pb-2">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-white text-xl font-bold select-none">
            {form.displayName
              ? form.displayName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
              : '?'}
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500">Avatar updates with your name</p>
        </div>

        {/* Basic info */}
        <div className="space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Profile</p>
          <Input
            label="Display Name"
            value={form.displayName}
            onChange={e => handleChange('displayName', e.target.value)}
            placeholder="Your Name"
            error={errors.displayName}
            autoComplete="name"
          />
          <Input
            label="Username"
            value={form.username}
            onChange={e => handleChange('username', e.target.value)}
            placeholder="your_username"
            error={errors.username}
            autoComplete="username"
          />
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
            <textarea
              value={form.bio}
              onChange={e => handleChange('bio', e.target.value)}
              placeholder="Tell the world about your food journey..."
              rows={3}
              className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-gray-100 border-gray-300 dark:border-dark-border placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none text-sm"
            />
          </div>
        </div>

        {/* Social links */}
        <div className="space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Social Links</p>

          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Instagram</label>
            <div className="flex items-center border rounded-lg overflow-hidden border-gray-300 dark:border-dark-border focus-within:ring-2 focus-within:ring-accent">
              <span className="px-3 py-2 bg-gray-50 dark:bg-dark-bg border-r border-gray-300 dark:border-dark-border text-pink-500">
                <InstagramIcon />
              </span>
              <input
                type="text"
                value={form.instagram}
                onChange={e => handleChange('instagram', e.target.value)}
                placeholder="@username"
                className="flex-1 px-3 py-2 bg-white dark:bg-dark-card text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none text-sm"
              />
            </div>
          </div>

          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">TikTok</label>
            <div className="flex items-center border rounded-lg overflow-hidden border-gray-300 dark:border-dark-border focus-within:ring-2 focus-within:ring-accent">
              <span className="px-3 py-2 bg-gray-50 dark:bg-dark-bg border-r border-gray-300 dark:border-dark-border text-gray-800 dark:text-gray-200">
                <TikTokIcon />
              </span>
              <input
                type="text"
                value={form.tiktok}
                onChange={e => handleChange('tiktok', e.target.value)}
                placeholder="@username"
                className="flex-1 px-3 py-2 bg-white dark:bg-dark-card text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1">
            Save Changes
          </Button>
        </div>

      </form>
    </Modal>
  );
}
