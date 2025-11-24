// components/StarRating.jsx
import React from 'react';

export default function StarRating({ rating, setRating }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div style={{ fontSize: '24px', cursor: 'pointer', display: 'flex', gap: '2px', color: '#ffcc00' }}>
      {stars.map((star) => (
        <span
          key={star}
          onClick={() => setRating(star)}
          style={{ 
            color: star <= rating ? '#ffcc00' : '#ccc', // Yellow if selected, gray otherwise
            transition: 'color 0.2s'
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}