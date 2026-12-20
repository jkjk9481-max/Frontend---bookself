'use client';

import { useEffect, useState } from 'react';
import { readShelf } from '@/lib/storage';

export default function SavedRating({ book }) {
  const [rating, setRating] = useState(book.rating);
  useEffect(() => {
    try {
      const saved = readShelf()?.find((item) => item.id === book.id);
      setRating(saved?.rating ?? book.rating);
    } catch {
      setRating(book.rating);
    }
  }, [book]);
  return (
    <div className="rating">
      별점{' '}
      <span>
        {'★'.repeat(rating)}
        {'☆'.repeat(5 - rating)}
      </span>{' '}
      {rating} / 5
    </div>
  );
}
