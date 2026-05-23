import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import type { BookDetail, UserBook } from '../services/api';
import { BookCard } from '../components/BookCard';
import { BookDetailsModal } from '../components/BookDetailsModal';
import { Search as SearchIcon, Compass, BookOpen, AlertCircle } from 'lucide-react';

const CATEGORIES = [
  { id: 'programming', label: 'Programming & Tech' },
  { id: 'fiction', label: 'Fiction' },
  { id: 'science', label: 'Science' },
  { id: 'history', label: 'History' },
  { id: 'biography', label: 'Biography' },
];

export const Search: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('programming');
  const [books, setBooks] = useState<BookDetail[]>([]);
  const [userBooks, setUserBooks] = useState<UserBook[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedBook, setSelectedBook] = useState<BookDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchUserBooks = async () => {
    try {
      const data = await api.userBooks.list();
      setUserBooks(data);
    } catch (err) {
      console.error('Error fetching user tracking list:', err);
    }
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.books.search(searchQuery);
      setBooks(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch search results');
    } finally {
      setLoading(false);
    }
  };

  // Run initial popular search
  useEffect(() => {
    const initPage = async () => {
      await fetchUserBooks();
      await handleSearch('Software Engineering');
    };
    initPage();
  }, []);

  const handleCategoryClick = async (category: string) => {
    setActiveCategory(category);
    setQuery('');
    setLoading(true);
    
    let q = 'Software Development';
    if (category === 'fiction') q = 'Classic Fiction';
    else if (category === 'science') q = 'Popular Science';
    else if (category === 'history') q = 'World History';
    else if (category === 'biography') q = 'Famous Biographies';

    await handleSearch(q);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveCategory('');
    handleSearch(query);
  };

  const handleSaveBook = async (trackingData: Partial<UserBook>) => {
    try {
      await api.userBooks.track(trackingData);
      await fetchUserBooks(); // Sync status badges on search cards
    } catch (err) {
      console.error('Failed to track book:', err);
    }
  };

  const handleRemoveBook = async (bookId: string) => {
    try {
      await api.userBooks.untrack(bookId);
      await fetchUserBooks(); // Sync status badges
    } catch (err) {
      console.error('Failed to untrack book:', err);
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      
      {/* Title */}
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 800, color: 'white', marginBottom: '8px' }}>
          Discover Books
        </h1>
        <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '15px' }}>
          Search millions of books from Google Books catalog and add them to your tracker.
        </p>
      </header>

      {/* Floating search input bar */}
      <form onSubmit={handleSearchSubmit} style={{
        display: 'flex',
        gap: '12px',
        maxWidth: '700px',
        marginBottom: '32px',
        position: 'relative'
      }}>
        <div style={{ position: 'relative', flexGrow: 1 }}>
          <SearchIcon size={20} style={{ position: 'absolute', left: '18px', top: '15px', color: 'hsl(var(--text-muted))' }} />
          <input
            type="text"
            placeholder="Search by title, author, isbn..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-field"
            style={{
              paddingLeft: '48px',
              height: '50px',
              fontSize: '16px',
              borderRadius: 'var(--radius-md)'
            }}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ padding: '0 28px', height: '50px' }}>
          Search
        </button>
      </form>

      {/* Category Selection Tabs */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '40px',
        borderBottom: '1px solid hsl(var(--border-color) / 0.5)',
        paddingBottom: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginRight: '12px', color: 'hsl(var(--text-muted))', fontSize: '14px', fontWeight: 600 }}>
          <Compass size={16} />
          <span>Quick Browse:</span>
        </div>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            style={{
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              border: activeCategory === cat.id ? '1px solid hsl(var(--color-primary) / 0.4)' : '1px solid hsl(var(--border-color))',
              background: activeCategory === cat.id ? 'hsl(var(--color-primary) / 0.15)' : 'hsl(var(--bg-surface))',
              color: activeCategory === cat.id ? 'white' : 'hsl(var(--text-secondary))',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Error state */}
      {error && (
        <div style={{
          background: 'hsl(var(--color-danger) / 0.1)',
          border: '1px solid hsl(var(--color-danger) / 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          color: 'hsl(0 85% 75%)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          marginBottom: '32px'
        }}>
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Book Grid */}
      {loading ? (
        <div style={{
          minHeight: '40vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <div className="spinner" />
          <span style={{ color: 'hsl(var(--text-secondary))', fontSize: '14px' }}>Querying book catalog...</span>
        </div>
      ) : books.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '28px'
        }}>
          {books.map((book) => {
            // Check if user is already tracking this book
            const tracked = userBooks.find((ub) => ub.bookId === book.id);
            return (
              <BookCard
                key={book.id}
                book={book}
                trackedInfo={tracked}
                onSelect={() => setSelectedBook(book)}
              />
            );
          })}
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '60px 24px', textAlign: 'center' }}>
          <BookOpen size={48} style={{ color: 'hsl(var(--text-muted))', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '18px', color: 'white', marginBottom: '4px' }}>No books found</h3>
          <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '14px' }}>
            Try searching for another keyword or check spelling.
          </p>
        </div>
      )}

      {/* Book Details Modal */}
      {selectedBook && (
        <BookDetailsModal
          book={selectedBook}
          trackedInfo={userBooks.find((ub) => ub.bookId === selectedBook.id)}
          onClose={() => setSelectedBook(null)}
          onSave={handleSaveBook}
          onRemove={handleRemoveBook}
        />
      )}

    </div>
  );
};
