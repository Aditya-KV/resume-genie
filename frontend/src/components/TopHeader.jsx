import React from 'react';

const TopHeader = ({ title, subtitle, searchQuery, onSearchChange }) => {
  return (
    <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="text-slate-500 mt-1">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-slate-500 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm">
          <span className="material-symbols-outlined text-sm">search</span>
          <input 
            type="text" 
            placeholder="Search insights..." 
            value={searchQuery || ''}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            className="outline-none bg-transparent text-sm w-48" 
          />
        </div>
        <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-slate-200 text-slate-500 shadow-sm hover:bg-slate-50">
          <span className="material-symbols-outlined text-xl">notifications</span>
        </button>
        <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-slate-200 text-slate-500 shadow-sm hover:bg-slate-50">
          <span className="material-symbols-outlined text-xl">help</span>
        </button>
        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border border-slate-200 shadow-sm">
          <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkh73IHD8Me2NXNp8PWsDGgzH8Xbt4rbyzOSCvDva0OOqQRhD5rLnGXS04JkPQAwN8mvAGfQtMUDnDUjM3hLIWPmMtPMOQfP_vj8EdixhHNwAIvksukg6px9s5N7HZNaCMfxGBzRT9cUpU_J49nmSnO5DXPmG4zbawVFbSzqJ1OvbI2pl5tXx2ARgcOeq8H3oDF5DsdN_Y9Jb8W9mTwUuX8E2I3e4N2t1YfgMdILyMi9B78eQwalfhmZumSB_t6tM4P5aKXCfF7S_w" alt="User" />
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
