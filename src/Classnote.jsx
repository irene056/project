import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, HardHat, Film, ArrowLeft, FileText, BookOpen } from 'lucide-react';

const TRADES = [
  {
    id: 'SOD',
    name: 'Software Development',
    icon: Code,
    style: 'bg-sky-100 border-sky-300 text-sky-950',
    iconColor: 'text-sky-700',
    modules: [
      {
        title: 'Web & Mobile Development',
        notes: [
          'Core Focus: Building responsive websites and cross-platform mobile apps using HTML, CSS, JavaScript, and React.',
          'Practical Skills: Component architecture, API integration, state management, and UI/UX best practices.',
          'Career Outcomes: Frontend Developer, Full-Stack Web Developer, and Mobile App Developer.',
        ],
      },
      {
        title: 'Database & Software Engineering',
        notes: [
          'Core Focus: Designing relational databases, writing optimized SQL queries, and building secure backend services.',
          'Practical Skills: Version control with Git/GitHub, software testing, debugging, and system deployment.',
          'Career Outcomes: Backend Developer, Database Administrator, and Junior Software Engineer.',
        ],
      },
    ],
  },
  {
    id: 'BDC',
    name: 'Building Construction',
    icon: HardHat,
    style: 'bg-amber-100 border-amber-300 text-amber-950',
    iconColor: 'text-amber-700',
    modules: [
      {
        title: 'Masonry & Structural Construction',
        notes: [
          'Core Focus: Foundation excavation, brick and block laying, concrete mixing, and structural reinforcement.',
          'Practical Skills: Reading construction plans, plastering, tiling, plumbing basics, and site safety compliance.',
          'Career Outcomes: Site Mason, Construction Supervisor, and Building Contractor.',
        ],
      },
      {
        title: 'CAD Drafting & Land Surveying',
        notes: [
          'Core Focus: Producing 2D/3D architectural drawings and measuring land elevations for building layouts.',
          'Practical Skills: AutoCAD drafting, leveling instruments, quantity estimation, and blueprint interpretation.',
          'Career Outcomes: CAD Technician, Assistant Land Surveyor, and Construction Estimator.',
        ],
      },
    ],
  },
  {
    id: 'MMP',
    name: 'Multimedia Production',
    icon: Film,
    style: 'bg-violet-100 border-violet-300 text-violet-950',
    iconColor: 'text-violet-700',
    modules: [
      {
        title: 'Graphic Design & Branding',
        notes: [
          'Core Focus: Visual communication, typography, color theory, and digital brand identity creation.',
          'Practical Skills: Logo and poster design in Adobe Illustrator, photo retouching in Photoshop, and print layout.',
          'Career Outcomes: Graphic Designer, Brand Identity Designer, and Print Production Specialist.',
        ],
      },
      {
        title: 'Video Production & Animation',
        notes: [
          'Core Focus: Cinematography, studio lighting, multi-track video editing, and 2D/3D motion graphics.',
          'Practical Skills: Camera operation, Premiere Pro & After Effects editing, and clean audio recording/mixing.',
          'Career Outcomes: Video Editor, Camera Operator, Content Creator, and Motion Graphics Designer.',
        ],
      },
    ],
  },
];

export default function Courses() {
  const [activeTrade, setActiveTrade] = useState(null);
  const [activeModule, setActiveModule] = useState(null);

  const selectedTrade = TRADES.find((t) => t.id === activeTrade);
  const selectedModule = selectedTrade?.modules.find((m) => m.title === activeModule);

  const handleTradeClick = (id) => {
    setActiveTrade(activeTrade === id ? null : id);
    setActiveModule(null);
  };

  return (
    <div className="p-6 flex flex-col gap-6">
      {/* Step 1: Trade Sub-menu Buttons */}
      <div className="flex flex-wrap gap-3">
        {TRADES.map(({ id, name, icon: Icon, style, iconColor }) => (
          <button
            key={id}
            onClick={() => handleTradeClick(id)}
            className={`px-4 py-3 rounded-xl border flex items-center gap-3 cursor-pointer transition ${style} ${
              activeTrade === id ? 'ring-2 ring-slate-800 shadow-sm' : 'opacity-90 hover:opacity-100'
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

      {/* Step 2: Module Sub-menu Buttons for Selected Trade */}
      {selectedTrade && (
        <div className="flex flex-wrap gap-3">
          {selectedTrade.modules.map((mod) => (
            <button
              key={mod.title}
              onClick={() => setActiveModule(activeModule === mod.title ? null : mod.title)}
              className={`px-4 py-2.5 rounded-xl border text-sm font-bold flex items-center gap-2 cursor-pointer transition ${
                activeModule === mod.title
                  ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{mod.title}</span>
            </button>
          ))}
        </div>
      )}

      {/* Step 3: Centered Trade Module Notes */}
      {selectedModule && (
        <div className="w-full flex justify-center">
          <div className="w-full max-w-xl p-5 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-center gap-2 font-bold text-base text-slate-900 border-b border-slate-200 pb-3">
              <FileText className="w-5 h-5 text-slate-600" />
              <span>{selectedModule.title} — Trade Overview</span>
            </div>

            <div className="space-y-2.5">
              {selectedModule.notes.map((note, index) => (
                <div key={index} className="p-3.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 leading-relaxed">
                  {note}
                </div>
              ))}
            </div>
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
