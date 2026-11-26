import React from 'react';
import { Link } from 'react-router-dom';

export default function Not() {
  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto p-2 sm:p-6 md:p-8 lg:p-10 bg-white rounded-md sm:rounded-lg shadow-inner border border-transparent text-center overflow-hidden">
      {/* 404 Number */}
      <h1 className="text-xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-blue-600 mb-1 sm:mb-2">
        404
      </h1>

      {/* Heading */}
      <h2 className="text-[11px] sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-800 mb-1.5 sm:mb-3 wrap-break-words">
        This Page Was Not Found
      </h2>

      {/* Message */}
      <p className="text-[8px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-gray-500 mb-3 sm:mb-6 leading-relaxed wrap-break-words">
        Sorry, the page you are looking for on MUTOVU TSS does not exist or has been moved.
      </p>

      {/* Recessed Info Box + Return Button */}
      <div className="p-2 sm:p-4 md:p-5 rounded bg-gray-50 shadow-inner border border-transparent">
        <Link
          to="/"
          className="inline-block w-full sm:w-auto px-3 sm:px-6 py-1.5 sm:py-2.5 rounded bg-blue-600 text-white hover:bg-blue-700 transition font-medium text-[9px] sm:text-sm md:text-base lg:text-lg border border-transparent"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
