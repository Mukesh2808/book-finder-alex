import React from 'react';

const SearchBar = ({ searchQuery, setSearchQuery, searchType, setSearchType }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Type Selector */}
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary md:w-48"
          aria-label="Search type"
        >
          <option value="title">Search by Title</option>
          <option value="author">Search by Author</option>
          <option value="subject">Search by Subject</option>
        </select>

        {/* Search Input */}
        <div className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Enter ${searchType}...`}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Search input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Popular Subjects Quick Access */}
      <div className="mt-4">
        <p className="text-sm text-gray-600 mb-2">Popular subjects:</p>
        <div className="flex flex-wrap gap-2">
          {['fiction', 'science', 'history', 'biography', 'fantasy', 'mystery'].map(subject => (
            <button
              key={subject}
              onClick={() => {
                setSearchType('subject');
                setSearchQuery(subject);
              }}
              className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
            >
              {subject.charAt(0).toUpperCase() + subject.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
