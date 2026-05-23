import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import type { UserBook } from '../services/api';
import { BookCard } from '../components/BookCard';
import { BookDetailsModal } from '../components/BookDetailsModal';
import { BookOpen, Award, Plus, Activity, BookMarked, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const [books, setBooks] = useState<UserBook[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedBook, setSelectedBook] = useState<UserBook | null>(null);

  const fetchBooks = async () => {
    try {
      const data = await api.userBooks.list();
      setBooks(data);
    } catch (err) {
      console.error('Error fetching user books:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleFavoriteToggle = async (book: UserBook, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const updated = await api.userBooks.track({
        ...book,
        favorite: !book.favorite,
      });
      setBooks(books.map((b) => (b.bookId === book.bookId ? updated : b)));
    } catch (err) {
      console.error('Failed to toggle favorite status:', err);
    }
  };

  const handleSaveBook = async (trackingData: Partial<UserBook>) => {
    try {
      await api.userBooks.track(trackingData);
      await fetchBooks();
    } catch (err) {
      console.error('Failed to save book changes:', err);
    }
  };

  const handleRemoveBook = async (bookId: string) => {
    try {
      await api.userBooks.untrack(bookId);
      await fetchBooks();
    } catch (err) {
      console.error('Failed to untrack book:', err);
    }
  };

  // Group books by status
  const reading = books.filter((b) => b.status === 'READING');
  const queue = books.filter((b) => b.status === 'WANT_TO_READ');
  const completed = books.filter((b) => b.status === 'COMPLETED');

  // Compute stats
  const totalBooks = books.length;
  const totalCompleted = completed.length;
  const totalReading = reading.length;
  const totalPagesRead = books.reduce((sum, b) => sum + b.currentPage, 0);

  if (loading) {
    return (
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div className="spinner" />
        <span style={{ color: 'hsl(var(--text-secondary))', fontSize: '14px' }}>Loading reading dashboard...</span>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      
      {/* Welcome header */}
      <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, color: 'white', marginBottom: '8px' }}>
            Reading Dashboard
          </h1>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '15px' }}>
            Welcome back! Here is a summary of your literary journey.
          </p>
        </div>
        
        <Link to="/search" className="btn btn-primary" style={{ height: '44px' }}>
          <Plus size={16} />
          Add a Book
        </Link>
      </header>

      {/* Stats Cards Row */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '48px'
      }}>
        
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'hsl(var(--color-primary) / 0.12)',
            border: '1px solid hsl(var(--color-primary) / 0.3)',
            width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
            display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center',
            color: 'hsl(var(--color-primary))'
          }}>
            <BookMarked size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Total Books</div>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'white', marginTop: '2px' }}>{totalBooks}</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'hsl(var(--color-accent) / 0.12)',
            border: '1px solid hsl(var(--color-accent) / 0.3)',
            width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
            display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center',
            color: 'hsl(var(--color-accent))'
          }}>
            <Activity size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Currently Reading</div>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'white', marginTop: '2px' }}>{totalReading}</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'hsl(var(--color-success) / 0.12)',
            border: '1px solid hsl(var(--color-success) / 0.3)',
            width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
            display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center',
            color: 'hsl(142 80% 65%)'
          }}>
            <Award size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Books Completed</div>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'white', marginTop: '2px' }}>{totalCompleted}</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: 'hsl(var(--color-secondary) / 0.12)',
            border: '1px solid hsl(var(--color-secondary) / 0.3)',
            width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
            display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center',
            color: 'hsl(var(--color-secondary))'
          }}>
            <BookOpen size={22} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'hsl(var(--text-secondary))', fontWeight: 600 }}>Pages Logged</div>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'white', marginTop: '2px' }}>{totalPagesRead}</div>
          </div>
        </div>

      </section>

      {/* Currently Reading Section */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '20px', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '4px', height: '18px', background: 'hsl(var(--color-primary))', borderRadius: 'var(--radius-full)' }} />
          Currently Reading
        </h2>

        {reading.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '24px'
          }}>
            {reading.map((book) => (
              <BookCard
                key={book.bookId}
                book={{
                  id: book.bookId,
                  title: book.title,
                  authors: book.authors,
                  coverUrl: book.coverUrl,
                }}
                trackedInfo={book}
                onSelect={() => setSelectedBook(book)}
                onFavoriteToggle={(e) => handleFavoriteToggle(book, e)}
              />
            ))}
          </div>
        ) : (
          <div className="glass-panel" style={{
            padding: '48px 24px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            <BookOpen size={48} style={{ color: 'hsl(var(--text-muted))' }} />
            <div>
              <h3 style={{ fontSize: '16px', color: 'white', marginBottom: '4px' }}>No books currently reading</h3>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '14px' }}>
                Find a book you love and start logging your progress!
              </p>
            </div>
            <Link to="/search" className="btn btn-secondary">
              <Search size={14} /> Search Catalog
            </Link>
          </div>
        )}
      </section>

      {/* Split Grid for Queue & History */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '40px',
      }}>
        <style>{`
          @media (min-width: 992px) {
            .split-grid {
              grid-template-columns: 1fr 1fr !important;
            }
          }
        `}</style>
        
        <div className="split-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
          
          {/* Queue Section */}
          <section>
            <h2 style={{ fontSize: '20px', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '4px', height: '18px', background: 'hsl(var(--color-accent))', borderRadius: 'var(--radius-full)' }} />
              Reading Queue ({queue.length})
            </h2>

            {queue.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                gap: '20px'
              }}>
                {queue.map((book) => (
                  <BookCard
                    key={book.bookId}
                    book={{
                      id: book.bookId,
                      title: book.title,
                      authors: book.authors,
                      coverUrl: book.coverUrl,
                    }}
                    trackedInfo={book}
                    onSelect={() => setSelectedBook(book)}
                    onFavoriteToggle={(e) => handleFavoriteToggle(book, e)}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', color: 'hsl(var(--text-secondary))', fontSize: '14px' }}>
                <BookMarked size={28} style={{ color: 'hsl(var(--text-muted))', marginBottom: '8px' }} />
                <p>Your queue is empty. Bookmark books for later.</p>
              </div>
            )}
          </section>

          {/* History Section */}
          <section>
            <h2 style={{ fontSize: '20px', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '4px', height: '18px', background: 'hsl(var(--color-success))', borderRadius: 'var(--radius-full)' }} />
              Reading History ({completed.length})
            </h2>

            {completed.length > 0 ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                gap: '20px'
              }}>
                {completed.map((book) => (
                  <BookCard
                    key={book.bookId}
                    book={{
                      id: book.bookId,
                      title: book.title,
                      authors: book.authors,
                      coverUrl: book.coverUrl,
                    }}
                    trackedInfo={book}
                    onSelect={() => setSelectedBook(book)}
                    onFavoriteToggle={(e) => handleFavoriteToggle(book, e)}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', color: 'hsl(var(--text-secondary))', fontSize: '14px' }}>
                <Award size={28} style={{ color: 'hsl(var(--text-muted))', marginBottom: '8px' }} />
                <p>No completed books yet. Finish a book to add it here!</p>
              </div>
            )}
          </section>

        </div>
      </div>

      {/* Book Details Modal overlay */}
      {selectedBook && (
        <BookDetailsModal
          book={{
            id: selectedBook.bookId,
            title: selectedBook.title,
            authors: selectedBook.authors,
            description: selectedBook.notes, // Synced to notes if descriptive sync is simple
            coverUrl: selectedBook.coverUrl,
            pageCount: selectedBook.totalPages,
          }}
          trackedInfo={selectedBook}
          onClose={() => setSelectedBook(null)}
          onSave={handleSaveBook}
          onRemove={handleRemoveBook}
        />
      )}

    </div>
  );
};
