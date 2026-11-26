import React, { useState } from 'react';

const Marks = () => {
  const [studentId, setStudentId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Sample student marks database
  const studentsMarks = {
    MTV001: {
      name: 'ikirezi durique',
      trade: 'SOD - Level 4',
      term: 'Term 1 - 2026',
      subjects: [
        { name: 'Database Management', marks: 88, total: 100 },
        { name: 'Mathematics', marks: 82, total: 100 },
        { name: 'Physics', marks: 79, total: 100 },
        { name: 'Web Development', marks: 91, total: 100 },
      ],
    },
    MTV002: {
      name: 'havugimana peter',
      trade: 'BDC - Level 3',
      term: 'Term 1 - 2026',
      subjects: [
        { name: 'Building Construction', marks: 85, total: 100 },
        { name: 'Technical Drawing', marks: 78, total: 100 },
        { name: 'Mathematics', marks: 74, total: 100 },
        { name: 'Physics', marks: 80, total: 100 },
      ],
    },
    MTV003: {
      name: 'niyidufasha providance',
      trade: 'MMP - Level 5',
      term: 'Term 1 - 2026',
      subjects: [
        { name: 'Graphic Design', marks: 92, total: 100 },
        { name: 'Audio & Video Editing', marks: 86, total: 100 },
        { name: 'Digital Photography', marks: 89, total: 100 },
        { name: 'Mathematics', marks: 77, total: 100 },
      ],
    },
  };

  const handleCheckMarks = (e) => {
    e.preventDefault();
    const formattedId = studentId.trim().toUpperCase();

    if (!formattedId) {
      setError('Please enter a Student ID.');
      setResult(null);
      return;
    }

    const foundStudent = studentsMarks[formattedId];
    if (foundStudent) {
      setResult(foundStudent);
      setError('');
    } else {
      setResult(null);
      setError('Student ID not found. Try MTV001, MTV002, or MTV003.');
    }
  };

  const totalObtained = result
    ? result.subjects.reduce((sum, item) => sum + item.marks, 0)
    : 0;
  const maxMarks = result
    ? result.subjects.reduce((sum, item) => sum + item.total, 0)
    : 0;
  const percentage = maxMarks > 0 ? ((totalObtained / maxMarks) * 100).toFixed(1) : 0;

  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-3xl mx-auto p-1.5 sm:p-5 md:p-6 lg:p-8 bg-white rounded-md sm:rounded-lg shadow-inner border border-transparent overflow-hidden">
      
      {/* Heading scales across watch, phone, tablet, laptop, desktop */}
      <h2 className="text-[11px] sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-800 mb-1 sm:mb-2 wrap-break-words">
        MUTOVU TSS Marks Checking
      </h2>

      {/* Subtitle */}
      <p className="text-[8px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-gray-500 mb-2.5 sm:mb-5 leading-relaxed wrap-break-words">
        Enter your Student ID (e.g., MTV001, MTV002, MTV003) to view your results.
      </p>

      {/* Search Form */}
      <form onSubmit={handleCheckMarks} className="flex flex-col sm:flex-row gap-1.5 sm:gap-3 mb-3 sm:mb-5">
        <input
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter Student ID..."
          className="w-full min-w-0 px-2 sm:px-3.5 md:px-4 py-1 sm:py-2 rounded bg-gray-100 text-gray-800 shadow-inner border border-transparent text-[9px] sm:text-sm md:text-base lg:text-lg focus:outline-none"
        />
        <button
          type="submit"
          className="w-full sm:w-auto px-2.5 sm:px-4 md:px-5 py-1 sm:py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition text-[9px] sm:text-sm md:text-base lg:text-lg font-medium shrink-0 border border-transparent cursor-pointer"
        >
          Check Marks
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="p-2 sm:p-3 rounded bg-red-50 text-red-600 text-[8px] sm:text-xs md:text-sm lg:text-base leading-relaxed border border-transparent wrap-break-words">
          {error}
        </div>
      )}

      {/* Marks Report Card */}
      {result && (
        <div className="w-full p-2 sm:p-4 md:p-5 lg:p-6 rounded bg-gray-50 shadow-inner border border-transparent space-y-2 sm:space-y-4 wrap-break-words">
          
          {/* Student Details */}
          <div className="space-y-0.5 sm:space-y-1">
            <h3 className="text-[10px] sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold text-blue-600">
              {result.name}
            </h3>
            <p className="text-[8px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-gray-600">
              <strong>Trade & Level:</strong> {result.trade}
            </p>
            <p className="text-[8px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-gray-600">
              <strong>Term:</strong> {result.term}
            </p>
          </div>

          {/* Subjects List */}
          <div className="space-y-1.5 sm:space-y-2">
            {result.subjects.map((sub, index) => (
              <div
                key={index}
                className="p-1.5 sm:p-2.5 md:p-3 rounded bg-white border border-transparent flex flex-col sm:flex-row sm:justify-between sm:items-center gap-0.5 text-[8px] sm:text-xs md:text-sm lg:text-base xl:text-lg leading-snug"
              >
                <span className="font-semibold text-gray-800 wrap-break-words">{sub.name}</span>
                <span className="font-bold text-blue-600 shrink-0">
                  {sub.marks} / {sub.total}
                </span>
              </div>
            ))}
          </div>

          {/* Overall Summary */}
          <div className="p-2 sm:p-3 md:p-4 rounded bg-blue-600 text-white text-[8px] sm:text-xs md:text-sm lg:text-base xl:text-lg font-bold flex flex-col sm:flex-row sm:justify-between gap-1 leading-snug">
            <span>Total: {totalObtained} / {maxMarks}</span>
            <span>Average: {percentage}% ({percentage >= 50 ? 'PASS' : 'FAIL'})</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marks;
