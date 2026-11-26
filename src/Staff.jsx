import React, { useState } from 'react';

const Staff = () => {
  const [tab, setTab] = useState(null);

  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto p-1.5 sm:p-6 md:p-8 bg-white rounded-md sm:rounded-lg shadow-inner border border-transparent overflow-hidden">
      <h2 className="text-[11px] sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-2 sm:mb-4 wrap-break-words">
        MUTOVU TSS Staff
      </h2>

      {/* Submenu Buttons (None selected by default) */}
      <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-3 mb-2.5 sm:mb-4">
        <button
          onClick={() => setTab('admin')}
          className={`w-full sm:w-auto px-2 sm:px-4 py-1 sm:py-2 rounded text-[9px] sm:text-base md:text-lg font-medium transition border border-transparent ${
            tab === 'admin' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'
          }`}
        >
          Administration Staff
        </button>

        <button
          onClick={() => setTab('teaching')}
          className={`w-full sm:w-auto px-2 sm:px-4 py-1 sm:py-2 rounded text-[9px] sm:text-base md:text-lg font-medium transition border border-transparent ${
            tab === 'teaching' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'
          }`}
        >
          Teaching Staff
        </button>
      </div>

      {/* Content displays only after clicking a submenu */}
      {tab && (
        <div className="w-full p-2 sm:p-4 md:p-5 rounded bg-gray-50 shadow-inner border border-transparent text-blue-600 text-[9px] sm:text-base md:text-lg lg:text-xl leading-relaxed wrap-break-words">
          {tab === 'admin' && (
            <div className="space-y-1 sm:space-y-1.5">
              <p>
                <strong className="text-gray-700">1. School Master:</strong> Nhahayo Isac
              </p>
              <p>
                <strong className="text-gray-700">2. Deputy Chief in Study (DOS):</strong> —
              </p>
              <p>
                <strong className="text-gray-700">3. Secretary:</strong> —
              </p>
              <p>
                <strong className="text-gray-700">4. Bursar:</strong> —
              </p>
              <p>
                <strong className="text-gray-700">5. Patron:</strong> —
              </p>
            </div>
          )}

          {tab === 'teaching' && (
            <div className="space-y-1 sm:space-y-1.5">
              <p>
                <strong className="text-gray-700">Database Teacher:</strong> Ngirabatware Pierre Celestin
              </p>
              <p>
                <strong className="text-gray-700">Teacher:</strong> Ndindiriyimana Athanase
              </p>
              <p>
                <strong className="text-gray-700">Math Teacher:</strong> Clarise
              </p>
              <p>
                <strong className="text-gray-700">Physics Teacher:</strong> Lea
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Staff;
