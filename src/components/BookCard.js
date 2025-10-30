import React, { forwardRef } from 'react';

const BookCard = forwardRef(({ book, isFavorite, onToggleFavorite }, ref) => {
  const placeholderImage = 'https://via.placeholder.com/180x270/e2e8f0/64748b?text=No+Cover';

  return (
    <div 
      ref={ref}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
    >
      {/* Cover Image */}
      <div className="relative h-72 bg-gray-200 overflow-hidden">
        <img
          src={book.coverUrl || placeholderImage}
          alt={`${book.title} cover`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = placeholderImage;
          }}
        />
        
        {/* Favorite Button */}
        <button
          onClick={onToggleFavorite}
          className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <span className="text-2xl">
            {isFavorite ? '❤️' : '🤍'}
          </span>
        </button>

        {/* E-book Badge */}
        {book.hasEbook && (
          <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            E-book Available
          </div>
        )}
      </div>

      {/* Book Details */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-800">
          {book.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-2">
          {book.authors.slice(0, 2).join(', ')}
          {book.authors.length > 2 && ` +${book.authors.length - 2} more`}
        </p>

        <div className="mt-auto space-y-1 text-sm text-gray-500">
          {book.firstPublishYear && (
            <p>📅 Published: {book.firstPublishYear}</p>
          )}
          
          {book.editionCount > 0 && (
            <p>📚 {book.editionCount} edition{book.editionCount !== 1 ? 's' : ''}</p>
          )}
          
          {book.pageCount && (
            <p>📄 ~{book.pageCount} pages</p>
          )}
        </div>

        {/* Subjects */}
        {book.subjects && book.subjects.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {book.subjects.slice(0, 3).map((subject, idx) => (
              <span
                key={idx}
                className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
              >
                {subject}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

export default BookCard;
