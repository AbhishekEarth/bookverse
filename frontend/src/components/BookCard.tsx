import React from 'react';
import { Star, Heart, Bookmark, CheckCircle2, PlayCircle } from 'lucide-react';
import { ProgressBar } from './ProgressBar';

interface BookCardProps {
  book: {
    id: string;
    title: string;
    authors: string[];
    coverUrl?: string;
  };
  trackedInfo?: {
    status: 'WANT_TO_READ' | 'READING' | 'COMPLETED';
    currentPage: number;
    totalPages: number;
    favorite: boolean;
    rating: number;
  };
  onSelect: () => void;
  onFavoriteToggle?: (e: React.MouseEvent) => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  trackedInfo,
  onSelect,
  onFavoriteToggle,
}) => {
  const isTracked = !!trackedInfo;
  const status = trackedInfo?.status;
  const favorite = trackedInfo?.favorite || false;
  const rating = trackedInfo?.rating || 0;
  
  // Calculate percentage
  const total = trackedInfo?.totalPages || 0;
  const current = trackedInfo?.currentPage || 0;
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  // Status badges
  const getStatusBadge = () => {
    if (!status) return null;
    switch (status) {
      case 'READING':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            background: 'hsl(var(--color-primary) / 0.25)',
            color: 'white',
            border: '1px solid hsl(var(--color-primary) / 0.5)',
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: 'var(--radius-full)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            <PlayCircle size={10} /> Reading
          </span>
        );
      case 'COMPLETED':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            background: 'hsl(var(--color-success) / 0.25)',
            color: 'hsl(142 80% 65%)',
            border: '1px solid hsl(var(--color-success) / 0.5)',
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: 'var(--radius-full)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            <CheckCircle2 size={10} /> Completed
          </span>
        );
      case 'WANT_TO_READ':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            background: 'hsl(var(--text-muted) / 0.3)',
            color: 'hsl(var(--text-secondary))',
            border: '1px solid hsl(var(--text-muted) / 0.5)',
            fontSize: '11px',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: 'var(--radius-full)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            <Bookmark size={10} /> Queue
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div 
      className="glass-panel animate-fade-in"
      onClick={onSelect}
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'var(--transition-bounce)',
        height: '100%',
        position: 'relative',
        border: isTracked 
          ? '1px solid hsl(var(--color-primary) / 0.25)' 
          : '1px solid hsl(var(--border-color) / 0.5)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.borderColor = 'hsl(var(--color-primary) / 0.5)';
        e.currentTarget.style.boxShadow = 'var(--shadow-glow)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = isTracked 
          ? 'hsl(var(--color-primary) / 0.25)' 
          : 'hsl(var(--border-color) / 0.5)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
    >
      {/* Book Thumbnail container */}
      <div style={{
        position: 'relative',
        paddingTop: '135%', // Standard book cover ratio
        width: '100%',
        backgroundColor: 'hsl(var(--bg-base) / 0.5)',
        overflow: 'hidden'
      }}>
        {book.coverUrl ? (
          <img 
            src={book.coverUrl} 
            alt={book.title}
            loading="lazy"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'var(--transition-smooth)'
            }}
          />
        ) : (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '16px',
            textAlign: 'center',
            background: 'linear-gradient(45deg, hsl(var(--bg-surface)), hsl(var(--bg-surface-hover)))',
            color: 'hsl(var(--text-secondary))'
          }}>
            <Bookmark size={36} style={{ marginBottom: '8px', color: 'hsl(var(--text-muted))' }} />
            <div style={{ fontWeight: 700, fontSize: '14px', lineBreak: 'anywhere' }}>{book.title}</div>
            <div style={{ fontSize: '11px', color: 'hsl(var(--text-muted))', marginTop: '4px' }}>
              {book.authors?.[0] || 'Unknown Author'}
            </div>
          </div>
        )}

        {/* Favorite Icon Toggle */}
        {onFavoriteToggle && (
          <button
            onClick={onFavoriteToggle}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: favorite ? 'hsl(var(--color-secondary) / 0.15)' : 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(4px)',
              color: favorite ? 'hsl(var(--color-secondary))' : 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)',
              border: favorite ? '1px solid hsl(var(--color-secondary) / 0.3)' : '1px solid rgba(255, 255, 255, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.stopPropagation();
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.stopPropagation();
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Heart size={14} fill={favorite ? 'currentColor' : 'transparent'} />
          </button>
        )}

        {/* Status Badge overlay */}
        {status && (
          <div style={{
            position: 'absolute',
            bottom: '12px',
            left: '12px'
          }}>
            {getStatusBadge()}
          </div>
        )}
      </div>

      {/* Info Container */}
      <div style={{
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between',
        gap: '12px'
      }}>
        <div>
          <h3 style={{
            fontSize: '15px',
            fontWeight: 600,
            lineHeight: '1.3',
            color: 'white',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            marginBottom: '4px'
          }}>
            {book.title}
          </h3>
          <p style={{
            fontSize: '13px',
            color: 'hsl(var(--text-secondary))',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {book.authors?.join(', ') || 'Unknown Author'}
          </p>
        </div>

        {/* Reading progress area */}
        {isTracked && status === 'READING' && (
          <div style={{ marginTop: 'auto' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              fontWeight: 500,
              color: 'hsl(var(--text-secondary))',
              marginBottom: '6px'
            }}>
              <span>Progress</span>
              <span style={{ fontWeight: 600, color: 'white' }}>{percentage}%</span>
            </div>
            <ProgressBar value={percentage} height={5} />
            <div style={{
              fontSize: '11px',
              color: 'hsl(var(--text-muted))',
              marginTop: '4px',
              textAlign: 'right'
            }}>
              {current} / {total} pages
            </div>
          </div>
        )}

        {isTracked && status === 'COMPLETED' && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 'auto',
            background: 'hsl(var(--color-success) / 0.05)',
            padding: '6px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid hsl(var(--color-success) / 0.1)'
          }}>
            <span style={{ fontSize: '11px', color: 'hsl(142 80% 65%)', fontWeight: 600 }}>Finished reading</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  size={12} 
                  fill={s <= rating ? 'hsl(var(--color-warning))' : 'transparent'} 
                  color={s <= rating ? 'hsl(var(--color-warning))' : 'hsl(var(--text-muted))'} 
                />
              ))}
            </div>
          </div>
        )}

        {isTracked && status === 'WANT_TO_READ' && (
          <div style={{
            fontSize: '12px',
            color: 'hsl(var(--text-muted))',
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <Bookmark size={12} />
            Added to queue
          </div>
        )}

        {!isTracked && (
          <div style={{
            marginTop: 'auto',
            fontSize: '12px',
            color: 'hsl(var(--color-primary))',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <span>Click to track</span>
          </div>
        )}
      </div>
    </div>
  );
};
