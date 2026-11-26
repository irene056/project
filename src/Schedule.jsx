import React, { useState } from 'react';

const Schedule = () => {
  const [trade, setTrade] = useState(null);

  const timetables = {
    SOD: [
      { day: 'Monday', time: '08:00 - 10:00', subject: 'Database Management', teacher: 'Ngirabatware Pierre Celestin' },
      { day: 'Tuesday', time: '10:30 - 12:30', subject: 'Web Development', teacher: 'SOD Teacher' },
      { day: 'Thursday', time: '14:00 - 16:00', subject: 'Programming Logic', teacher: 'Ndindiriyimana Athanase' },
    ],
    BDC: [
      { day: 'Monday', time: '08:00 - 10:00', subject: 'Building Construction Tech', teacher: 'BDC Teacher' },
      { day: 'Wednesday', time: '10:30 - 12:30', subject: 'Technical Drawing', teacher: 'BDC Teacher' },
      { day: 'Friday', time: '14:00 - 16:00', subject: 'Site Practice', teacher: 'BDC Teacher' },
    ],
    MMP: [
      { day: 'Tuesday', time: '08:00 - 10:00', subject: 'Graphic Design', teacher: 'MMP Teacher' },
      { day: 'Thursday', time: '10:30 - 12:30', subject: 'Audio & Video Editing', teacher: 'MMP Teacher' },
      { day: 'Friday', time: '08:00 - 10:00', subject: 'Digital Photography', teacher: 'MMP Teacher' },
    ],
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-3xl mx-auto p-1.5 sm:p-6 md:p-8 bg-white rounded-md sm:rounded-lg shadow-inner border border-transparent overflow-hidden">
      <h2 className="text-[11px] sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-2 sm:mb-4 wrap-break-words">
        MUTOVU TSS Class Schedule
      </h2>

      {/* Trade Submenus (None selected by default) */}
      <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-3 mb-2.5 sm:mb-4">
        {['SOD', 'BDC', 'MMP'].map((item) => (
          <button
            key={item}
            onClick={() => setTrade(item)}
            className={`w-full sm:w-auto px-2 sm:px-4 py-1 sm:py-2 rounded text-[9px] sm:text-base md:text-lg font-medium transition border border-transparent ${
              trade === item ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Timetable Display */}
      {trade && (
        <div className="w-full p-2 sm:p-4 md:p-5 rounded bg-gray-50 shadow-inner border border-transparent space-y-2 sm:space-y-3">
          <h3 className="text-[10px] sm:text-base md:text-lg lg:text-xl font-bold text-blue-600 wrap-break-words">
            {trade} Weekly Timetable
          </h3>

          <div className="space-y-1.5 sm:space-y-2">
            {timetables[trade].map((slot, index) => (
              <div
                key={index}
                className="p-2 sm:p-3 rounded bg-white border border-transparent text-[9px] sm:text-sm md:text-base lg:text-lg leading-relaxed wrap-break-words"
              >
                <p className="font-bold text-gray-800">
                  {slot.day} ({slot.time})
                </p>
                <p className="text-blue-600 font-medium">{slot.subject}</p>
                <p className="text-gray-500 text-[8px] sm:text-xs md:text-sm">
                  Teacher: {slot.teacher}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;
