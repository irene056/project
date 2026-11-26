import React, { useState } from 'react';

const REMOTE_DATA = {
  SOD: [
    { id: 'MTV-001', name: 'Mugisha shalom', level: 'Level 3', status: 'Present', time: '07:42 AM' },
    { id: 'MTV-002', name: 'uwamohoro divine', level: 'Level 4', status: 'Present', time: '07:45 AM' },
    { id: 'MTV-003', name: 'uwamahoro divine', level: 'Level 5', status: 'Absent', time: '08:05 AM' },
  ],
  BDC: [
    { id: 'MTV-008', name: 'ishimwe simeon', level: 'Level 3', status: 'Present', time: '07:40 AM' },
    { id: 'MTV-009', name: 'Umutoni Grace', level: 'Level 4', status: 'Present', time: '07:48 AM' },
    { id: 'MTV-010', name: 'Nsengiyumva Olivier', level: 'Level 5', status: 'Absent', time: '08:10 AM' },
  ],
  MMP: [
    { id: 'MTV-005', name: 'Habimana Patrick', level: 'Level 3', status: 'Present', time: '07:38 AM' },
    { id: 'MTV-006', name: 'Mukamana Sandrine', level: 'Level 4', status: 'Late', time: '08:19 AM' },
    { id: 'MTV-007', name: 'Bizimana Kevin', level: 'Level 5', status: 'Present', time: '07:55 AM' },
  ],
};

export default function Attendance() {
  const [selectedTrade, setSelectedTrade] = useState(null);

  return (
    <div className="space-y-4 text-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900">
          Attendance for student in:
        </h2>
        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
          Marked Remotely
        </span>
      </div>

      {/* Trade Buttons: SOD, BDC, MMP */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div
          onClick={() => setSelectedTrade('SOD')}
          className={`p-4 rounded-xl border font-bold text-center cursor-pointer transition text-sm sm:text-base ${
            selectedTrade === 'SOD'
              ? 'bg-blue-600 text-white border-blue-600 shadow'
              : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
          }`}
        >
          SOD
        </div>

        <div
          onClick={() => setSelectedTrade('BDC')}
          className={`p-4 rounded-xl border font-bold text-center cursor-pointer transition text-sm sm:text-base ${
            selectedTrade === 'BDC'
              ? 'bg-blue-600 text-white border-blue-600 shadow'
              : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
          }`}
        >
          BDC
        </div>

        <div
          onClick={() => setSelectedTrade('MMP')}
          className={`p-4 rounded-xl border font-bold text-center cursor-pointer transition text-sm sm:text-base ${
            selectedTrade === 'MMP'
              ? 'bg-blue-600 text-white border-blue-600 shadow'
              : 'bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100'
          }`}
        >
          MMP
        </div>
      </div>

      {/* Displays Remote Attendance List Only After Clicking a Trade */}
      {selectedTrade && (
        <div className="mt-4 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <span className="font-bold text-sm sm:text-base text-slate-800">
              {selectedTrade} — Remote Attendance Records
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Synced Today
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-500 uppercase text-xs">
                  <th className="py-2.5 px-4">ID</th>
                  <th className="py-2.5 px-4">Student Name</th>
                  <th className="py-2.5 px-4">Level</th>
                  <th className="py-2.5 px-4">Remote Time</th>
                  <th className="py-2.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {REMOTE_DATA[selectedTrade].map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-mono text-slate-600">
                      {student.id}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">
                      {student.name}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600">
                      {student.level}
                    </td>
                    <td className="py-2.5 px-4 text-slate-500">
                      {student.time}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          student.status === 'Present'
                            ? 'bg-emerald-100 text-emerald-800'
                            : student.status === 'Late'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
