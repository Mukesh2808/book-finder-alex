import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';
import BookCard from './components/BookCard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { searchBooks } from './services/api';

function App() {
  // State management
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('title');
  const [filters, setFilters] = useState({
    yearFrom: '',
    yearTo: '',
    language: '',
    hasEbook: false
  });
  const [favorites, setFavorites] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalResults, setTotalResults] = useState(0);
  const observer = useRef();
  const lastBookRef = useRef();

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('bookFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('bookFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const formatBooks = useCallback((docs) => {
    return docs.map(book => ({
      id: book.key || book.cover_edition_key || Math.random().toString(),
      title: book.title || 'Unknown Title',
      authors: book.author_name || ['Unknown Author'],
      coverUrl: book.cover_i 
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
        : null,
      firstPublishYear: book.first_publish_year,
      publisher: book.publisher ? book.publisher[0] : null,
      isbn: book.isbn ? book.isbn[0] : null,
      language: book.language ? book.language[0] : null,
      hasEbook: book.ebook_access === 'borrowable' || book.ebook_access === 'public',
      pageCount: book.number_of_pages_median,
      subjects: book.subject ? book.subject.slice(0, 5) : [],
      editionCount: book.edition_count || 0
    }));
  }, []);

  const handleSearch = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      if (page === 1) {
        setBooks([]);
        setCurrentPage(1);
      }

      const query = searchQuery.trim();
      const results = await searchBooks(query, searchType, filters, page);
      
      if (results.docs && results.docs.length > 0) {
        const formattedBooks = formatBooks(results.docs);
        setBooks(prevBooks => page === 1 ? formattedBooks : [...prevBooks, ...formattedBooks]);
        setTotalResults(results.numFound || 0);
        setHasMore(results.docs.length === 100);
      } else {
        setBooks([]);
        setTotalResults(0);
        setHasMore(false);
        setError('No books found. Try a different search term or filters.');
      }
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to fetch books. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, searchType, filters, formatBooks]);

  const loadMoreBooks = useCallback(async () => {
    if (loading || !hasMore) return;
    
    try {
      setLoading(true);
      const query = searchQuery.trim();
      const results = await searchBooks(query, searchType, filters, currentPage);
      
      if (results.docs && results.docs.length > 0) {
        const formattedBooks = formatBooks(results.docs);
        setBooks(prev => [...prev, ...formattedBooks]);
        setHasMore(results.docs.length === 100);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error('Load more error:', err);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, searchQuery, searchType, filters, currentPage, formatBooks]);

  // Handle search with debouncing
  useEffect(() => {
    const delaySearch = setTimeout(() => {
      if (searchQuery.trim()) {
        handleSearch(1);
      } else {
        setBooks([]);
        setTotalResults(0);
      }
    }, 500);

    return () => clearTimeout(delaySearch);
  }, [searchQuery, searchType, filters, handleSearch]);

  // Infinite scroll observer
  useEffect(() => {
    if (loading) return;
    
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setCurrentPage(prevPage => prevPage + 1);
      }
    });
    
    if (lastBookRef.current) {
      observer.current.observe(lastBookRef.current);
    }
  }, [loading, hasMore]);

  // Load more books when page changes
  useEffect(() => {
    if (currentPage > 1 && searchQuery.trim()) {
      loadMoreBooks();
    }
  }, [currentPage, searchQuery, loadMoreBooks]);

  const toggleFavorite = (bookId) => {
    setFavorites(prev => {
      if (prev.includes(bookId)) {
        return prev.filter(id => id !== bookId);
      } else {
        return [...prev, bookId];
      }
    });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      yearFrom: '',
      yearTo: '',
      language: '',
      hasEbook: false
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold mb-2">📚 Book Finder</h1>
          <p className="text-blue-100">Discover your next favorite book</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            searchType={searchType}
            setSearchType={setSearchType}
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <aside className="lg:w-1/4">
            <FilterPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
            />
          </aside>

          {/* Results Section */}
          <section className="lg:w-3/4">
            {/* Results Header */}
            {totalResults > 0 && !loading && (
              <div className="mb-4 text-gray-600">
                Found {totalResults.toLocaleString()} results
              </div>
            )}

            {/* Error Message */}
            {error && <ErrorMessage message={error} />}

            {/* Books Grid */}
            {books.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {books.map((book, index) => (
                  <BookCard
                    key={`${book.id}-${index}`}
                    book={book}
                    isFavorite={favorites.includes(book.id)}
                    onToggleFavorite={() => toggleFavorite(book.id)}
                    ref={index === books.length - 1 ? lastBookRef : null}
                  />
                ))}
              </div>
            )}

            {/* Loading Spinner */}
            {loading && <LoadingSpinner />}

            {/* Initial State */}
            {!loading && books.length === 0 && !error && !searchQuery && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📖</div>
                <p className="text-xl text-gray-600 mb-2">Start searching for books</p>
                <p className="text-gray-500">Try searching by title, author, or subject</p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>Powered by Open Library API</p>
          <p className="text-sm text-gray-400 mt-2">
            Built for book lovers everywhere
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
