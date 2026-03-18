import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext.jsx';

export default function Toast() {
  const { state, dispatch } = useApp();
  const { toastMessage } = state;

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => dispatch({ type: 'UI_HIDE_TOAST' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, dispatch]);

  if (!toastMessage) return null;

  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  return (
    <div className={`fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg text-white font-medium shadow-lg ${colors[toastMessage.type] || 'bg-gray-800'} animate-fade-in`}>
      {toastMessage.text}
    </div>
  );
}
