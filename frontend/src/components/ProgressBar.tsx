import React from 'react';

interface ProgressBarProps {
  value: number; // percentage (0 - 100)
  height?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, height = 8 }) => {
  const percentage = Math.min(Math.max(value, 0), 100);

  return (
    <div style={{
      width: '100%',
      backgroundColor: 'hsl(var(--border-color))',
      height: `${height}px`,
      borderRadius: 'var(--radius-full)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div style={{
        width: `${percentage}%`,
        height: '100%',
        background: 'linear-gradient(90deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))',
        borderRadius: 'var(--radius-full)',
        transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
      }} />
    </div>
  );
};
