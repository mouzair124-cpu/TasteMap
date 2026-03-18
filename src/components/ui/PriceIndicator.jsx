import React from 'react';
import { PRICE_RANGES } from '../../utils/formatters.js';

const colorMap = {
  '#22c55e': 'text-green-500',
  '#f59e0b': 'text-amber-400',
  '#f97316': 'text-orange-500',
  '#ef4444': 'text-red-500',
  '#a855f7': 'text-purple-500',
};

export default function PriceIndicator({ pricePoint }) {
  const range = PRICE_RANGES.find(r => r.label === pricePoint);
  const colorClass = range ? (colorMap[range.color] || 'text-green-500') : 'text-green-500';
  return (
    <span className={`text-xs font-semibold ${colorClass}`}>
      {pricePoint || '—'}<span className="font-normal text-gray-400"> /person</span>
    </span>
  );
}
