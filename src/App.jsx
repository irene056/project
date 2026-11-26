import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

import Home from './Home';
import Contact from './Contact';
import Attendance from './Attendance';
import Classnote from './Classnote';
import Course from './Courses';
import Registration from './Registration';
import About from './About';
import Staff from './Staff';
import Help from './assets/Help';
import Schedule from './Schedule';
import Marks from './Marks';
import Not from './Not';

import {
  Home as HomeIcon,
  Phone,
  Info,
  UserPlus,
  BookOpen,
  Users,
  Calendar,
  FileText,
  Award,
  CheckSquare,
  HelpCircle,
  GraduationCap,
  Sun,
  Moon,
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  const menus = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Contact', path: '/contact', icon: Phone },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Registration', path: '/registration', icon: UserPlus },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Staff', path: '/staff', icon: Users },
    { name: 'Schedule', path: '/schedule', icon: Calendar },
    { name: 'Class Note', path: '/classnote', icon: FileText },
    { name: 'Marks Checking', path: '/marks', icon: Award },
    { name: 'Attendance', path: '/attendance', icon: CheckSquare },
    { name: 'Help', path: '/help', icon: HelpCircle },
  ];

  return (
    <BrowserRouter>
      
      <div
        className={`min-h-screen sm:h-screen w-full max-w-full sm:overflow-hidden flex flex-col gap-1 sm:gap-3 lg:gap-4 p-1 sm:p-3 md:p-4 lg:p-5 xl:p-3 transition-colors duration-200 ${
          darkMode
            ? 'bg-slate-950 text-slate-100'
            : 'bg-slate-100 text-slate-800'
        }`}
      >

      
        <div
          className={`shrink-0 w-full min-w-0 p-1.5 sm:p-4 md:p-4 lg:p-5 xl:p-6 rounded-md sm:rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 transition-colors ${
            darkMode
              ? 'bg-linear-to-r from-slate-900 via-blue-950 to-indigo-950 text-white border border-slate-800'
              : 'bg-linear-to-r from-blue-700 via-blue-600 to-sky-500 text-white'
          }`}
        >
          <div className="min-w-0">
            <h1 className="text-[10px] sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-extrabold tracking-wide truncate">
              MUTOVU TSS
            </h1>

            <p className="hidden sm:block text-blue-100 text-xs sm:text-sm md:text-base mt-0.5 truncate">
              School Management System
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 sm:gap-3">
            <span className="bg-white/15 px-1.5 sm:px-4 py-0.5 sm:py-2 rounded text-[8px] sm:text-sm md:text-base font-semibold">
              2026
            </span>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center gap-1 sm:gap-2 bg-white/15 hover:bg-white/25 px-1.5 sm:px-4 py-0.5 sm:py-2 rounded text-[8px] sm:text-sm md:text-base font-semibold transition cursor-pointer"
            >
              {darkMode ? <Sun className="w-2.5 h-2.5 sm:w-4 sm:h-4" /> : <Moon className="w-2.5 h-2.5 sm:w-4 sm:h-4" />}
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>

        {/* LEFT SIDEBAR + RIGHT CONTENT ON ALL DEVICES */}
        <div className="flex-1 sm:min-h-0 grid grid-cols-[50px_minmax(0,1fr)] sm:grid-cols-[175px_minmax(0,1fr)] md:grid-cols-[205px_minmax(0,1fr)] lg:grid-cols-[235px_minmax(0,1fr)] xl:grid-cols-[265px_minmax(0,1fr)] 2xl:grid-cols-[300px_minmax(0,1fr)] gap-1 sm:gap-4 lg:gap-6">

          {/* VERTICAL LEFT SIDEBAR */}
          <aside
            className={`sm:h-full sm:overflow-y-auto overflow-x-hidden w-full min-w-0 p-1 sm:p-3 md:p-3.5 lg:p-4 rounded-md sm:rounded-xl transition-colors duration-200 ${
              darkMode
                ? 'bg-slate-900 text-slate-200 border border-slate-800'
                : 'bg-slate-900 text-white'
            }`}
          >
            <nav>
              <ul className="flex flex-col gap-1 sm:gap-1.5">

                {/* SCHOOL NAME */}
                <li className="bg-blue-600 text-white px-0.5 sm:px-3 py-1 sm:py-2.5 rounded flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-0.5 sm:gap-2 font-bold shadow mb-0.5 sm:mb-1.5 text-center sm:text-left">
                  <GraduationCap className="w-3 h-3 sm:w-5 sm:h-5 lg:w-6 lg:h-6 shrink-0" />
                  <span className="text-[6px] sm:text-sm md:text-base xl:text-lg leading-none wrap-break-words sm:truncate">
                    MUTOVU
                  </span>
                </li>

                {/* NAVIGATION MENUS */}
                {menus.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.path} className="min-w-0">
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-0.5 sm:gap-2 lg:gap-2.5 px-0.5 sm:px-3 lg:px-3.5 py-1 sm:py-2.5 rounded font-medium transition min-w-0 text-center sm:text-left ${
                            isActive
                              ? 'bg-blue-600 text-white font-bold shadow'
                              : 'text-slate-200 hover:bg-slate-800 hover:text-white'
                          }`
                        }
                      >
                        <Icon className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 shrink-0" />
                        <span className="w-full text-[7px] sm:text-xs md:text-sm lg:text-base leading-tight truncate">
                          {item.name}
                        </span>
                      </NavLink>
                    </li>
                  );
                })}

              </ul>
            </nav>
          </aside>

          {/* RIGHT SIDE CONTENT AREA */}
          <div className="sm:h-full sm:min-h-0 flex flex-col gap-1.5 sm:gap-3 sm:overflow-y-auto sm:pr-1">
            <main
              className={`flex-1 min-w-0 w-full p-1.5 sm:p-4 md:p-5 lg:p-6 xl:p-8 rounded-md sm:rounded-xl shadow-sm transition-colors duration-200 ${
                darkMode
                  ? 'bg-slate-900 text-slate-100 border border-slate-800'
                  : 'bg-white text-slate-800'
              }`}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/registration" element={<Registration />} />
                <Route path="/courses" element={<Course />} />
                <Route path="/staff" element={<Staff />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/classnote" element={<Classnote />} />
                <Route path="/marks" element={<Marks />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/about" element={<About />} />
                <Route path="/help" element={<Help />} />
                <Route path="*" element={<Not />} />
              </Routes>
            </main>

            {/* FOOTER */}
            <footer
              className={`shrink-0 text-center text-[8px] sm:text-sm md:text-base py-1.5 sm:py-3 border-t flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 ${
                darkMode
                  ? 'border-slate-800 text-slate-400'
                  : 'border-slate-200 text-slate-500'
              }`}
            >
              <span>©irene 2026 . All Rights Reserved.</span>

              <span className="hidden sm:inline">•</span>

              <a
                href="https://nesa.gov.rw"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-semibold underline transition ${
                  darkMode
                    ? 'text-sky-400 hover:text-sky-300'
                    : 'text-blue-600 hover:text-blue-800'
                }`}
              >
                Visit NESA Official Website
              </a>
            </footer>
          </div>

        </div>

      </div>
    </BrowserRouter>
  );
}
