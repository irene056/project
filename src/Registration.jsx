import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, GraduationCap, CheckCircle, ArrowLeft } from 'lucide-react';

export default function Registration() {
  const [formType, setFormType] = useState(null);
  const [message, setMessage] = useState('');

  const toggle = (type) => {
    setFormType(formType === type ? null : type);
    setMessage('');
  };

  const handleSubmit = (e, label) => {
    e.preventDefault();
    e.target.reset();
    setFormType(null);
    setMessage(`${label} registration successful!`);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => toggle('parent')}
          className={`w-full sm:w-fit px-4 py-3 rounded-xl border flex items-center gap-2.5 font-bold text-sm cursor-pointer transition ${
            formType === 'parent' ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-50 text-slate-800 border-blue-200'
          }`}
        >
          <Users className="w-5 h-5 shrink-0" />
          <span>Parent Registration</span>
        </button>

        <button
          type="button"
          onClick={() => toggle('student')}
          className={`w-full sm:w-fit px-4 py-3 rounded-xl border flex items-center gap-2.5 font-bold text-sm cursor-pointer transition ${
            formType === 'student' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50 text-slate-800 border-emerald-200'
          }`}
        >
          <GraduationCap className="w-5 h-5 shrink-0" />
          <span>Student Registration</span>
        </button>
      </div>

      {message && (
        <div className="w-full max-w-md p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {formType === 'parent' && (
        <form onSubmit={(e) => handleSubmit(e, 'Parent')} className="w-full max-w-md p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="parentFullName" className="text-sm font-semibold text-slate-700">
              Parent Full Name
            </label>
            <input
              id="parentFullName"
              type="text"
              name="parentFullName"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="parentPhone" className="text-sm font-semibold text-slate-700">
              Phone (e.g. 078...)
            </label>
            <input
              id="parentPhone"
              type="tel"
              name="parentPhone"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="studentName" className="text-sm font-semibold text-slate-700">
              Student Name
            </label>
            <input
              id="studentName"
              type="text"
              name="studentName"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              required
            />
          </div>

          <button type="submit" className="w-full sm:w-fit px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold cursor-pointer">
            Submit
          </button>
        </form>
      )}

      {formType === 'student' && (
        <form onSubmit={(e) => handleSubmit(e, 'Student')} className="w-full max-w-md p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="studentFullName" className="text-sm font-semibold text-slate-700">
              Student Full Name
            </label>
            <input
              id="studentFullName"
              type="text"
              name="studentFullName"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="trade" className="text-sm font-semibold text-slate-700">
              Select Trade
            </label>
            <select
              id="trade"
              name="trade"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              required
            >
              <option value="" disabled selected></option>
              <option value="SOD">SOD - Software Development</option>
              <option value="MMP">MMP - Multimedia Production</option>
              <option value="BDC">BDC - Building Construction</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="level" className="text-sm font-semibold text-slate-700">
              Select Level
            </label>
            <select
              id="level"
              name="level"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              required
            >
              <option value="" disabled selected></option>
              <option value="L3">Level 3</option>
              <option value="L4">Level 4</option>
              <option value="L5">Level 5</option>
            </select>
          </div>

          <button type="submit" className="w-full sm:w-fit px-5 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold cursor-pointer">
            Submit
          </button>
        </form>
      )}

      {/* Styled Back to Home Link at the bottom */}
      <div className="pt-2">
        <Link 
          to="/" 
          className="group w-fit px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-slate-900 hover:shadow-sm transition inline-flex items-center gap-2 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-slate-900 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
