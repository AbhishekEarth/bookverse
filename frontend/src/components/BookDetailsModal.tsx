import React, { useState, useEffect } from 'react';
import { X, Heart, Star, Bookmark, Calendar, User, BookOpen, Trash2, Check } from 'lucide-react';
import type { UserBook } from '../services/api';

interface BookDetailsModalProps {
  book: {
    id: string;
    title: string;
    authors: string[];
    description: string;
    coverUrl?: string;
    publisher?: string;
    publishedDate?: string;
    pageCount?: number;
    categories?: string[];
    averageRating?: number;
  };
  trackedInfo?: UserBook;
  onClose: () => void;
  onSave: (trackingData: Partial<UserBook>) => Promise<void>;
  onRemove?: (bookId: string) => Promise<void>;
}

export const BookDetailsModal: React.FC<BookDetailsModalProps> = ({
  book,
  trackedInfo,
  onClose,
  onSave,
  onRemove,
}) => {
  const isTracked = !!trackedInfo;
  const [status, setStatus] = useState<'WANT_TO_READ' | 'READING' | 'COMPLETED'>(
    trackedInfo?.status || 'WANT_TO_READ'
  );
  const [currentPage, setCurrentPage] = useState<number>(trackedInfo?.currentPage || 0);
  const [totalPages, setTotalPages] = useState<number>(
    trackedInfo?.totalPages || book.pageCount || 100
  );
  const [favorite, setFavorite] = useState<boolean>(trackedInfo?.favorite || false);
  const [rating, setRating] = useState<number>(trackedInfo?.rating || 0);
  const [notes, setNotes] = useState<string>(trackedInfo?.notes || '');
  const [saving, setSaving] = useState<boolean>(false);

  // Sync state if trackedInfo changes
  useEffect(() => {
    if (trackedInfo) {
      setStatus(trackedInfo.status);
      setCurrentPage(trackedInfo.currentPage);
      setTotalPages(trackedInfo.totalPages || book.pageCount || 100);
      setFavorite(trackedInfo.favorite);
      setRating(trackedInfo.rating);
      setNotes(trackedInfo.notes);
    }
  }, [trackedInfo, book.pageCount]);

  // Adjust current page if status is set to Completed
  const handleStatusChange = (newStatus: 'WANT_TO_READ' | 'READING' | 'COMPLETED') => {
    setStatus(newStatus);
    if (newStatus === 'COMPLETED') {
      setCurrentPage(totalPages);
    } else if (newStatus === 'WANT_TO_READ') {
      setCurrentPage(0);
    }
  };

  // Adjust status if slider is adjusted
  const handlePageSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setCurrentPage(val);
    if (val >= totalPages) {
      setStatus('COMPLETED');
    } else if (val > 0) {
      setStatus('READING');
    } else {
      setStatus('WANT_TO_READ');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave({
        bookId: book.id,
        title: book.title,
        authors: book.authors,
        coverUrl: book.coverUrl || '',
        status,
        currentPage,
        totalPages,
        favorite,
        rating,
        notes,
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    if (!onRemove) return;
    setSaving(true);
    try {
      await onRemove(book.id);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 8, 15, 0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div 
        className="glass-panel-heavy animate-scale-in"
        style={{
          width: '100%',
          maxWidth: '850px',
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          padding: '32px',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '32px',
          borderRadius: 'var(--radius-lg)'
        }}
      >
        {/* On desktop view, use grid-template-columns: 320px 1fr */}
        <style>{`
          @media (min-width: 768px) {
            .modal-content-grid {
              grid-template-columns: 260px 1fr !important;
            }
          }
        `}</style>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="btn-icon"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            borderRadius: '50%'
          }}
        >
          <X size={20} />
        </button>

        <div className="modal-content-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '32px'
        }}>
          
          {/* Left Column: Book Metadata */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              width: '100%',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid hsl(var(--border-color))',
              position: 'relative',
              paddingTop: '145%'
            }}>
              {book.coverUrl ? (
                <img 
                  src={book.coverUrl} 
                  alt={book.title} 
                  style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover'
                  }}
                />
              ) : (
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, width: '100%', height: '100%',
                  display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                  background: 'linear-gradient(45deg, hsl(var(--bg-surface)), hsl(var(--bg-surface-hover)))',
                  color: 'hsl(var(--text-secondary))', padding: '16px', textAlign: 'center'
                }}>
                  <Bookmark size={48} style={{ color: 'hsl(var(--text-muted))', marginBottom: '12px' }} />
                  <div style={{ fontWeight: 700 }}>{book.title}</div>
                </div>
              )}
            </div>

            {/* Book Meta Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'hsl(var(--text-secondary))' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={14} style={{ color: 'hsl(var(--color-primary))' }} />
                <span><strong>Author:</strong> {book.authors?.join(', ') || 'Unknown'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Calendar size={14} style={{ color: 'hsl(var(--color-accent))' }} />
                <span><strong>Published:</strong> {book.publishedDate || 'Unknown'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BookOpen size={14} style={{ color: 'hsl(var(--color-secondary))' }} />
                <span><strong>Publisher:</strong> {book.publisher || 'Unknown'}</span>
              </div>
              {book.categories && book.categories.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                  {book.categories.map((cat, idx) => (
                    <span 
                      key={idx} 
                      style={{
                        background: 'hsl(var(--bg-surface-hover))',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '11px',
                        border: '1px solid hsl(var(--border-color) / 0.5)'
                      }}
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Tracking Configuration */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'white', marginBottom: '8px', paddingRight: '40px' }}>
                {book.title}
              </h2>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '15px', fontWeight: 500 }}>
                by {book.authors?.join(', ') || 'Unknown Author'}
              </p>
            </div>

            {/* Synopsis */}
            <div style={{
              background: 'hsl(var(--bg-base) / 0.4)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid hsl(var(--border-color) / 0.4)',
              maxHeight: '150px',
              overflowY: 'auto',
              fontSize: '14px',
              color: 'hsl(var(--text-secondary))',
              lineHeight: '1.6'
            }}>
              <p dangerouslySetInnerHTML={{ __html: book.description || 'No description available for this book.' }} />
            </div>

            {/* Tracker Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', borderTop: '1px solid hsl(var(--border-color))', paddingTop: '20px' }}>
              <h3 style={{ fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Star size={16} style={{ color: 'hsl(var(--color-primary))' }} />
                Reading Log Configuration
              </h3>

              {/* Status & Favorites */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
                    Reading Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => handleStatusChange(e.target.value as any)}
                    className="input-field"
                    style={{ background: 'hsl(var(--bg-surface-hover))' }}
                  >
                    <option value="WANT_TO_READ">Want to Read</option>
                    <option value="READING">Reading</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setFavorite(!favorite)}
                    className="btn"
                    style={{
                      backgroundColor: favorite ? 'hsl(var(--color-secondary) / 0.12)' : 'hsl(var(--bg-surface-hover))',
                      border: favorite ? '1px solid hsl(var(--color-secondary) / 0.4)' : '1px solid hsl(var(--border-color))',
                      color: favorite ? 'hsl(var(--color-secondary))' : 'hsl(var(--text-secondary))',
                      height: '45px',
                    }}
                  >
                    <Heart size={16} fill={favorite ? 'currentColor' : 'transparent'} />
                    {favorite ? 'Starred Favorite' : 'Mark Favorite'}
                  </button>
                </div>
              </div>

              {/* Pages & Progress Bar Slider */}
              {status !== 'WANT_TO_READ' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
                        Current Page
                      </label>
                      <input
                        type="number"
                        min="0"
                        max={totalPages}
                        value={currentPage}
                        onChange={(e) => {
                          const val = Math.min(Math.max(parseInt(e.target.value, 10) || 0, 0), totalPages);
                          setCurrentPage(val);
                          if (val >= totalPages) setStatus('COMPLETED');
                          else if (val > 0) setStatus('READING');
                        }}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
                        Total Pages
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={totalPages}
                        onChange={(e) => {
                          const val = Math.max(parseInt(e.target.value, 10) || 1, 1);
                          setTotalPages(val);
                          if (currentPage > val) setCurrentPage(val);
                        }}
                        className="input-field"
                      />
                    </div>
                  </div>

                  {/* Range Slider */}
                  <div style={{ marginTop: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'hsl(var(--text-secondary))', marginBottom: '6px' }}>
                      <span>Reading Progress</span>
                      <span>{Math.round((currentPage / totalPages) * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max={totalPages}
                      value={currentPage}
                      onChange={handlePageSliderChange}
                      className="custom-slider"
                    />
                  </div>
                </div>
              )}

              {/* Rating stars */}
              {status === 'COMPLETED' && (
                <div>
                  <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
                    My Rating
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: star <= rating ? 'hsl(var(--color-warning))' : 'hsl(var(--text-muted))',
                          transition: 'var(--transition-smooth)'
                        }}
                      >
                        <Star size={24} fill={star <= rating ? 'currentColor' : 'transparent'} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Review Notes */}
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'hsl(var(--text-secondary))', marginBottom: '6px', fontWeight: 600 }}>
                  Reader Notes / Review
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Capture key takeaways, reviews, quotes or thoughts about the book..."
                  className="input-field"
                  style={{
                    minHeight: '80px',
                    resize: 'vertical',
                    lineHeight: '1.5',
                    fontSize: '14px'
                  }}
                />
              </div>

              {/* Actions: Save or Remove */}
              <div style={{
                display: 'flex',
                gap: '12px',
                marginTop: '10px',
                borderTop: '1px solid hsl(var(--border-color))',
                paddingTop: '20px'
              }}>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn btn-primary"
                  style={{ flexGrow: 1 }}
                >
                  <Check size={18} />
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>

                {isTracked && onRemove && (
                  <button
                    onClick={handleRemove}
                    disabled={saving}
                    className="btn btn-danger"
                    style={{ gap: '6px' }}
                  >
                    <Trash2 size={16} />
                    Untrack
                  </button>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
