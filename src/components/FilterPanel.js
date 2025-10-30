import React from 'react';

const FilterPanel = ({ filters, onFilterChange, onClearFilters }) => {
  const handleChange = (key, value) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  const hasActiveFilters = filters.yearFrom || filters.yearTo || filters.language || filters.hasEbook;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Publication Year */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Publication Year
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="From"
            value={filters.yearFrom}
            onChange={(e) => handleChange('yearFrom', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            min="1000"
            max={new Date().getFullYear()}
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            placeholder="To"
            value={filters.yearTo}
            onChange={(e) => handleChange('yearTo', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            min="1000"
            max={new Date().getFullYear()}
          />
        </div>
      </div>

      {/* Language */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Language
        </label>
        <select
          value={filters.language}
          onChange={(e) => handleChange('language', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm"
        >
          <option value="">All Languages</option>
          <option value="eng">English</option>
          <option value="spa">Spanish</option>
          <option value="fre">French</option>
          <option value="ger">German</option>
          <option value="ita">Italian</option>
          <option value="por">Portuguese</option>
          <option value="jpn">Japanese</option>
          <option value="chi">Chinese</option>
        </select>
      </div>

      {/* E-book Availability */}
      <div className="mb-6">
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={filters.hasEbook}
            onChange={(e) => handleChange('hasEbook', e.target.checked)}
            className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
          />
          <span className="ml-2 text-sm text-gray-700">E-book available</span>
        </label>
      </div>

      {/* Info Box */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-xs text-gray-600">
          💡 Tip: Use filters to narrow down your search results and find exactly what you're looking for!
        </p>
      </div>
    </div>
  );
};

export default FilterPanel;
