import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, HardHat, Film, ArrowLeft, BookOpen } from 'lucide-react';

const TRADES = [
  {
    id: 'SOD',
    name: 'Software Development',
    icon: Code,
    style: 'bg-sky-100 border-sky-300 text-sky-950',
    iconColor: 'text-sky-700',
    modules: ['Web & Mobile App Development', 'Database Design (SQL)', 'Algorithms & Data Structures', 'Version Control (Git)'],
  },
  {
    id: 'BDC',
    name: 'Building Construction',
    icon: HardHat,
    style: 'bg-amber-100 border-amber-300 text-amber-950',
    iconColor: 'text-amber-700',
    modules: ['Masonry & Concrete Work', 'Technical Drawing & CAD', 'Land Surveying', 'Plumbing & Construction Safety'],
  },
  {
    id: 'MMP',
    name: 'Multimedia Production',
    icon: Film,
    style: 'bg-violet-100 border-violet-300 text-violet-950',
    iconColor: 'text-violet-700',
    modules: ['Graphic Design & Branding', 'Video Editing & Cinematography', '2D/3D Animation', 'Audio & Sound Production'],
  },
];

export default function Courses() {
  const [active, setActive] = useState(null);
  const selected = TRADES.find((t) => t.id === active);

  return (
    <div className="p-6 flex flex-col gap-6">
      {/* Trade Sub-menu Buttons */}
      <div className="flex flex-wrap gap-3">
        {TRADES.map(({ id, name, icon: Icon, style, iconColor }) => (
          <button
            key={id}
            onClick={() => setActive(active === id ? null : id)}
            className={`px-4 py-3 rounded-xl border flex items-center gap-3 cursor-pointer transition ${style} ${
              active === id ? 'ring-2 ring-slate-800 shadow-sm' : 'opacity-90 hover:opacity-100'
            }`}
          >
            <Icon className={`w-6 h-6 ${iconColor}`} />
            <div className="text-left">
              <h3 className="font-bold text-sm">{id}</h3>
              <p className="text-xs opacity-80">{name}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Centered Module Notes Panel */}
      {selected && (
        <div className="w-full flex justify-center">
          <div className="w-full max-w-md p-5 rounded-xl bg-slate-50 border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-center gap-2 font-bold text-base text-slate-800">
              <BookOpen className="w-5 h-5 text-slate-600" />
              <span>{selected.id} Module Notes</span>
            </div>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1.5 pt-1">
              {selected.modules.map((mod) => (
                <li key={mod}>{mod}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Back to Home Link */}
      <Link
        to="/"
        className="w-fit px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 inline-flex items-center gap-2 text-sm font-bold"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
