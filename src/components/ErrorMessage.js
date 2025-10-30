import React from 'react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
      <div className="flex items-start">
        <span className="text-2xl mr-3">⚠️</span>
        <div>
          <h3 className="font-semibold text-red-800 mb-1">Error</h3>
          <p className="text-red-700 text-sm">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
