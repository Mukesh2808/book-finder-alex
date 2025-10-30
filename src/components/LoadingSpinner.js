import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-primary rounded-full animate-spin"></div>
        <p className="text-gray-600 mt-4 text-center">Loading books...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
