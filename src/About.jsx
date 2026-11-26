import React from 'react';

const About = () => {
  const leadership = [
    { role: 'School Master', name: 'Nhahayo Isac' },
    { role: 'Database Teacher', name: 'Ngirabatware Pierre Celestin' },
    { role: 'React,devops and version TEACHER', name: 'Ndindiriyimana Athanase' },
  ];

  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-3xl mx-auto p-2.5 sm:p-6 md:p-8 bg-white rounded-lg shadow-inner border overflow-hidden">
      {/* Header */}
      <h2 className="text-sm sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-2 sm:mb-3 wrap-break-words">
        About MUTOVU TSS
      </h2>

      <p className="text-[11px] sm:text-sm md:text-base lg:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed wrap-break-words">
        MUTOVU Technical Secondary School (TSS) is dedicated to providing quality technical and vocational education, equipping students with practical skills for academic and career excellence.
      </p>

      {/* School Administration & Staff */}
      <h3 className="text-xs sm:text-lg md:text-xl font-semibold text-blue-600 mb-2 sm:mb-3">
        School Leadership & Staff
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
        {leadership.map((person, index) => (
          <div
            key={index}
            className="p-2.5 sm:p-4 rounded-lg bg-gray-50 shadow-inner border wrap-break-words"
          >
            <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-blue-600 uppercase">
              {person.role}
            </p>
            <p className="text-xs sm:text-base md:text-lg font-bold text-gray-800 mt-1">
              {person.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
