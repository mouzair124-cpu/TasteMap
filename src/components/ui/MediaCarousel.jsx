import React, { useState, useRef } from 'react';

export default function MediaCarousel({ items, className = '' }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  if (!items || items.length === 0) return null;

  // Single item — no carousel needed
  if (items.length === 1) {
    const item = items[0];
    return (
      <div className={`w-full aspect-square overflow-hidden bg-black ${className}`}>
        {item.type === 'video' ? (
          <video src={item.url} className="w-full h-full object-cover" controls muted playsInline />
        ) : (
          <img src={item.url} alt="" className="w-full h-full object-cover" loading="lazy" />
        )}
      </div>
    );
  }

  function prev(e) {
    e?.stopPropagation();
    setIndex(i => (i - 1 + items.length) % items.length);
  }

  function next(e) {
    e?.stopPropagation();
    setIndex(i => (i + 1) % items.length);
  }

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStartX.current = null;
  }

  const current = items[index];

  return (
    <div
      className={`relative w-full aspect-square overflow-hidden bg-black select-none ${className}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Media */}
      {current.type === 'video' ? (
        <video src={current.url} className="w-full h-full object-cover" controls muted playsInline />
      ) : (
        <img src={current.url} alt="" className="w-full h-full object-cover" loading="lazy" />
      )}

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
        aria-label="Previous"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
        aria-label="Next"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
        {items.map((_, i) => (
          <span
            key={i}
            className={`block rounded-full transition-all ${i === index ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'}`}
          />
        ))}
      </div>

      {/* Video badge */}
      {current.type === 'video' && (
        <span className="absolute top-2 right-2 bg-black/50 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">
          VIDEO
        </span>
      )}
    </div>
  );
}
