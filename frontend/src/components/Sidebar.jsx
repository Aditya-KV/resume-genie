import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ onUploadNew }) => {
  return (
    <aside className="hidden lg:flex flex-col h-screen sticky top-0 left-0 pt-8 pb-8 px-4 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 w-64">
      <div className="px-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xl">insights</span>
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-900 dark:text-slate-50">CareerPulse</h1>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">AI Career Intelligence</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-2">
        <NavLink to="/dashboard" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 transition-all duration-300 rounded-lg ${isActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-r-4 border-secondary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
          <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
          <span className="font-data-mono text-data-mono font-medium">Dashboard</span>
        </NavLink>
        <NavLink to="/analysis" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 transition-all duration-300 rounded-lg ${isActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-r-4 border-secondary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
          <span className="material-symbols-outlined" data-icon="insights">insights</span>
          <span className="font-data-mono text-data-mono font-medium">Analysis</span>
        </NavLink>
        <NavLink to="/job-match" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 transition-all duration-300 rounded-lg ${isActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-r-4 border-secondary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
          <span className="material-symbols-outlined" data-icon="compare_arrows">compare_arrows</span>
          <span className="font-data-mono text-data-mono font-medium">Job Match</span>
        </NavLink>
        <NavLink to="/resume-builder" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 transition-all duration-300 rounded-lg ${isActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-r-4 border-secondary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
          <span className="material-symbols-outlined">edit_document</span>
          <span className="font-data-mono text-data-mono font-medium">Resume Builder</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 transition-all duration-300 rounded-lg ${isActive ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-r-4 border-secondary' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
          <span className="material-symbols-outlined" data-icon="settings">settings</span>
          <span className="font-data-mono text-data-mono font-medium">Settings</span>
        </NavLink>
      </nav>
      <div className="px-4 pt-4 mt-4">
        <button onClick={onUploadNew} className="w-full py-3 px-4 bg-primary text-white rounded-lg font-data-mono text-data-mono hover:opacity-90 transition-opacity flex justify-center items-center gap-2">
          <span className="material-symbols-outlined text-sm">upload_file</span>
          Upload New Resume
        </button>
      </div>
      <div className="mt-auto px-4">
        <button className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all duration-300 rounded-lg w-full">
          <span className="material-symbols-outlined" data-icon="logout">logout</span>
          <span className="font-data-mono text-data-mono">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
