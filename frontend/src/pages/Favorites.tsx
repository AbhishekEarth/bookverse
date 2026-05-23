import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import type { UserBook } from '../services/api';
import { BookCard } from '../components/BookCard';
import { BookDetailsModal } from '../components/BookDetailsModal';
import { Heart, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<UserBook[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedBook, setSelectedBook] = useState<UserBook | null>(null);

  const fetchFavorites = async () => {
    try {
      const data = await api.userBooks.favorites();
      setFavorites(data);
    } catch (err) {
      console.error('Error fetching favorites list:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleFavoriteToggle = async (book: UserBook, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      // Toggle favorite property on server
      await api.userBooks.track({
        ...book,
        favorite: !book.favorite,
      });
      // Refresh list to instantly filter out if unstarred
      await fetchFavorites();
    } catch (err) {
      console.error('Failed to toggle favorite status:', err);
    }
  };

  const handleSaveBook = async (trackingData: Partial<UserBook>) => {
    try {
      await api.userBooks.track(trackingData);
      await fetchFavorites();
    } catch (err) {
      console.error('Failed to save book changes:', err);
    }
  };

  const handleRemoveBook = async (bookId: string) => {
    try {
      await api.userBooks.untrack(bookId);
      await fetchFavorites();
    } catch (err) {
      console.error('Failed to untrack book:', err);
    }
  };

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
        <span style={{ color: 'hsl(var(--text-secondary))', fontSize: '14px' }}>Loading favorites...</span>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      
      {/* Title */}
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 800, color: 'white', marginBottom: '8px' }}>
          My Favorites
        </h1>
        <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '15px' }}>
          Your handpicked selection of top-rated reads and starred books.
        </p>
      </header>

      {/* Grid */}
      {favorites.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '28px'
        }}>
          {favorites.map((book) => (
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
          padding: '64px 24px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'hsl(var(--color-secondary) / 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'hsl(var(--color-secondary))'
          }}>
            <Heart size={28} fill="currentColor" />
          </div>
          <div>
            <h3 style={{ fontSize: '18px', color: 'white', marginBottom: '4px' }}>No favorites yet</h3>
            <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '14px', maxWidth: '400px', margin: '0 auto' }}>
              Stars or favorite your top reads from search results or your dashboard, and they will show up here.
            </p>
          </div>
          <Link to="/search" className="btn btn-secondary" style={{ marginTop: '8px' }}>
            <Search size={14} /> Find books to star
          </Link>
        </div>
      )}

      {/* Book Details Modal */}
      {selectedBook && (
        <BookDetailsModal
          book={{
            id: selectedBook.bookId,
            title: selectedBook.title,
            authors: selectedBook.authors,
            description: selectedBook.notes,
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
