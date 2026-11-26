import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Home() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen w-full m-0 p-0 border-0 overflow-x-hidden bg-[url('/3.png')] bg-cover bg-center bg-no-repeat sm:bg-fixed">
      <div className="w-full max-w-7xl xl:max-w-340 2xl:max-w-[1600px] mx-auto px-2 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-3 sm:py-8 md:py-10 lg:py-12 space-y-3 sm:space-y-8 lg:space-y-10 2xl:space-y-12">
      
        {!isHome && (
          <div>
            <Link 
              to="/" 
              className="inline-block text-[10px] sm:text-sm lg:text-base font-semibold text-white/90 hover:text-white hover:underline transition"
            >
              Back Home
            </Link>
          </div>
        )}

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 bg-transparent py-1 sm:py-4 rounded-xl sm:rounded-2xl">
          <div>
            <h1 className="text-xs sm:text-2xl md:text-3xl lg:text-4xl xl:text-[42px] 2xl:text-5xl font-bold text-white tracking-tight leading-tight drop-shadow-xs wrap-break-words">
              SCHOOL Management System
            </h1>
          </div>
          <Link
            to="/registration"
            className="w-full sm:w-fit text-center sm:text-left px-2.5 py-1.5 sm:px-5 sm:py-3 lg:px-6 lg:py-3.5 rounded-lg sm:rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition inline-block text-[10px] sm:text-sm md:text-base xl:text-lg font-semibold shrink-0 shadow-sm"
          >
            New Registration
          </Link>
        </div>

        {/* Quick Access Grid */}
        <div className="space-y-2 sm:space-y-4 lg:space-y-5">
          <h2 className="text-[10px] sm:text-sm lg:text-base 2xl:text-lg font-bold uppercase tracking-wider text-slate-200 drop-shadow-xs">
            Quick Access
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6 2xl:gap-8">
            <Link 
              to="/attendance" 
              className="w-full px-2.5 py-2 sm:px-5 sm:py-4 lg:p-6 2xl:p-7 rounded-lg sm:rounded-xl bg-emerald-100/95 border border-emerald-300 hover:bg-emerald-200 hover:shadow-md transition block"
            >
              <h3 className="font-bold text-[10px] sm:text-base lg:text-lg 2xl:text-xl text-emerald-950 wrap-break-words">
                Check Attendance
              </h3>
            </Link>

            <Link 
              to="/schedule" 
              className="w-full px-2.5 py-2 sm:px-5 sm:py-4 lg:p-6 2xl:p-7 rounded-lg sm:rounded-xl bg-amber-100/95 border border-amber-300 hover:bg-amber-200 hover:shadow-md transition block"
            >
              <h3 className="font-bold text-[10px] sm:text-base lg:text-lg 2xl:text-xl text-amber-950 wrap-break-words">
                Schedule
              </h3>
            </Link>

            <Link 
              to="/courses" 
              className="w-full px-2.5 py-2 sm:px-5 sm:py-4 lg:p-6 2xl:p-7 rounded-lg sm:rounded-xl bg-sky-100/95 border border-sky-300 hover:bg-sky-200 hover:shadow-md transition block"
            >
              <h3 className="font-bold text-[10px] sm:text-base lg:text-lg 2xl:text-xl text-sky-950 wrap-break-words">
                Trades
              </h3>
            </Link>

            <Link 
              to="/classnote" 
              className="w-full px-2.5 py-2 sm:px-5 sm:py-4 lg:p-6 2xl:p-7 rounded-lg sm:rounded-xl bg-rose-100/95 border border-rose-300 hover:bg-rose-200 hover:shadow-md transition block"
            >
              <h3 className="font-bold text-[10px] sm:text-base lg:text-lg 2xl:text-xl text-rose-950 wrap-break-words">
                Class Note
              </h3>
            </Link>
          </div>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 lg:gap-6 2xl:gap-8">
          <div className="p-2.5 sm:p-5 lg:p-6 2xl:p-8 rounded-lg sm:rounded-2xl bg-slate-50/95 backdrop-blur-xs border border-slate-200 shadow-xs min-w-0">
            <p className="text-[9px] sm:text-sm xl:text-base font-semibold text-slate-500">
              Active Trades
            </p>
            <p className="text-[11px] sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-bold text-slate-900 wrap-break-words">
              SOD, MMP, BDC
            </p>
          </div>

          <div className="p-2.5 sm:p-5 lg:p-6 2xl:p-8 rounded-lg sm:rounded-2xl bg-slate-50/95 backdrop-blur-xs border border-slate-200 shadow-xs min-w-0">
            <p className="text-[9px] sm:text-sm xl:text-base font-semibold text-slate-500">
              Training Levels
            </p>
            <p className="text-[11px] sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-bold text-slate-900 wrap-break-words">
              Level 3 – Level 5
            </p>
          </div>

          <div className="p-2.5 sm:p-5 lg:p-6 2xl:p-8 rounded-lg sm:rounded-2xl bg-slate-50/95 backdrop-blur-xs border border-slate-200 shadow-xs min-w-0">
            <p className="text-[9px] sm:text-sm xl:text-base font-semibold text-slate-500">
              Today's Status
            </p>
            <p className="text-[11px] sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-bold text-slate-900 wrap-break-words">
              Classes in Session
            </p>
          </div>
        </div>

       
       

      </div>
    </div>
  );
}
