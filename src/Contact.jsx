import React, { useState } from 'react';

const Contact = () => {
  const [tab, setTab] = useState(null);

  return (
    <div className="w-[92%] sm:w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto mt-6 sm:mt-10 p-4 sm:p-6 md:p-8 bg-white rounded-lg shadow-inner border overflow-hidden">
      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-4 wrap-break-words">
        MUTOVU TSS Contact
      </h2>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4">
        <button
          onClick={() => setTab('email')}
          className={`w-full sm:w-auto px-4 py-2 rounded text-sm sm:text-base md:text-lg ${
            tab === 'email' ? 'bg-blue-600 text-white' : 'bg-gray-100'
          }`}
        >
          Email
        </button>
        <button
          onClick={() => setTab('phone')}
          className={`w-full sm:w-auto px-4 py-2 rounded text-sm sm:text-base md:text-lg ${
            tab === 'phone' ? 'bg-blue-600 text-white' : 'bg-gray-100'
          }`}
        >
          Phone Number
        </button>
      </div>

      {/* Content */}
      {tab && (
        <div className="w-full p-3 sm:p-4 md:p-5 rounded bg-gray-50 shadow-inner text-blue-600 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed  wrap-break-words">
          {tab === 'email' && (
            <p className="break-all">mutovu288tss@gmail.com</p>
          )}

          {tab === 'phone' && (
            <p>
              School Master: 0788034523 <br />
              SOD Teacher: 0786957465 <br />
              BDC Teacher: 0782345654 <br />
              MMP Teacher: 0785465434
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Contact;
