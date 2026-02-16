'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface FeedbackButtonsProps {
  messageId: string;
  gameSlug?: string;
}

export function FeedbackButtons({ messageId, gameSlug }: FeedbackButtonsProps) {
  const [rating, setRating] = useState<'up' | 'down' | null>(null);

  const sendFeedback = async (value: 'up' | 'down') => {
    const newRating = rating === value ? null : value;
    setRating(newRating);
    if (newRating) {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId, rating: newRating, gameSlug }),
      });
    }
  };

  return (
    <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
      <motion.button
        whileTap={{ scale: 1.2 }}
        onClick={() => sendFeedback('up')}
        aria-label="Thumbs up"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--color-text-muted)',
          cursor: 'pointer',
          padding: '4px',
          opacity: rating === 'up' ? 1 : 0.5,
          transition: 'opacity 150ms',
        }}
      >
        <ThumbsUp size={14} />
      </motion.button>
      <motion.button
        whileTap={{ scale: 1.2 }}
        onClick={() => sendFeedback('down')}
        aria-label="Thumbs down"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--color-text-muted)',
          cursor: 'pointer',
          padding: '4px',
          opacity: rating === 'down' ? 1 : 0.5,
          transition: 'opacity 150ms',
        }}
      >
        <ThumbsDown size={14} />
      </motion.button>
    </div>
  );
}
