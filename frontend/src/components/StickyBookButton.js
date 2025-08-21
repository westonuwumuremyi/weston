import React from 'react';
import { Calendar } from 'lucide-react';

const StickyBookButton = () => {
  return (
    <a
      href="https://westphotographer.pixieset.com/booking/signature-mini-family-session-stone-mountain-park"
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary btn-sticky"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-xs)',
        whiteSpace: 'nowrap'
      }}
    >
      <Calendar size={18} />
      Book Now
    </a>
  );
};

export default StickyBookButton;