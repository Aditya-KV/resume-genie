import React from 'react';

const TopNavBar = () => (
  <header className="fixed top-0 left-0 w-full flex items-center justify-between px-6 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm z-50">
    <div className="flex items-center gap-2">
      <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-slate-50">CareerPulse AI</span>
    </div>
    <div className="hidden md:flex items-center gap-8">
      <nav className="flex items-center gap-6">
        <a className="text-slate-900 dark:text-white font-semibold text-body-md" href="#">Dashboard</a>
        <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded text-body-md" href="#">Analysis</a>
        <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded text-body-md" href="#">Job Match</a>
      </nav>
      <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
        <button className="material-symbols-outlined text-slate-500" data-icon="notifications">notifications</button>
        <button className="material-symbols-outlined text-slate-500" data-icon="help_outline">help_outline</button>
        <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
          <img alt="User profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkh73IHD8Me2NXNp8PWsDGgzH8Xbt4rbyzOSCvDva0OOqQRhD5rLnGXS04JkPQAwN8mvAGfQtMUDnDUjM3hLIWPmMtPMOQfP_vj8EdixhHNwAIvksukg6px9s5N7HZNaCMfxGBzRT9cUpU_J49nmSnO5DXPmG4zbawVFbSzqJ1OvbI2pl5tXx2ARgcOeq8H3oDF5DsdN_Y9Jb8W9mTwUuX8E2I3e4N2t1YfgMdILyMi9B78eQwalfhmZumSB_t6tM4P5aKXCfF7S_w" />
        </div>
      </div>
    </div>
  </header>
);

const Landing = ({ onFileSelected, loading, error }) => {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <TopNavBar />
      <main className="pt-24 pb-12 px-margin-page max-w-container-max mx-auto">
        <section className="text-center mb-stack-lg max-w-2xl mx-auto">
          <h1 className="font-headline-xl text-headline-xl text-primary mb-stack-sm tracking-tighter">Your Future, Quantified by AI.</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Upload your resume to receive professional, data-driven career insights and optimize your profile for high-tier job matches.</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 bg-white rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-slate-200 p-stack-lg">
            <div className="flex items-center justify-between mb-stack-md">
              <h2 className="font-headline-md text-headline-md">Resume Analysis</h2>
              <span className="font-label-caps text-label-caps bg-secondary-fixed text-secondary px-3 py-1 rounded-full">AI ENABLED</span>
            </div>
            
            <label className="relative group cursor-pointer block">
              <input type="file" accept=".pdf" className="hidden" onChange={(e) => onFileSelected(e.target.files[0])} disabled={loading} />
              <div className={`border-2 border-dashed ${loading ? 'border-secondary bg-secondary/5' : 'border-slate-300 bg-slate-50'} rounded-xl p-12 transition-all duration-300 hover:border-secondary hover:bg-white flex flex-col items-center justify-center text-center`}>
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className={`material-symbols-outlined text-secondary text-4xl ${loading ? 'animate-bounce' : ''}`} data-icon="upload_file">upload_file</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">{loading ? 'Analyzing your resume...' : 'Drag and drop your resume'}</h3>
                <p className="font-body-md text-body-md text-outline mb-6">Supports PDF (Max 10MB)</p>
                <div className={`bg-primary text-on-primary font-body-md px-6 py-2.5 rounded-lg transition-all ${loading ? 'opacity-50' : 'active:opacity-80'}`}>
                  {loading ? 'Processing...' : 'Browse Files'}
                </div>
                {error && <p className="text-error mt-4 font-body-md">{error}</p>}
              </div>
            </label>

            <div className="mt-8 flex items-center gap-4 p-4 rounded-lg bg-surface-container-low border border-outline-variant">
              <span className="material-symbols-outlined text-on-tertiary-container" data-icon="security" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
              <div>
                <p className="font-label-caps text-label-caps text-primary">SECURE PROCESSING</p>
                <p className="font-body-md text-body-md text-on-surface-variant">Your data is encrypted and analyzed by our private AI model.</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-gutter">
            <div className="bg-white rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary" data-icon="target">target</span>
                <h2 className="font-headline-md text-headline-md">Target Match</h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">Paste a job description to see how well you align with the role.</p>
              <textarea className="w-full h-48 bg-slate-50 border border-slate-200 rounded-lg p-4 font-body-md text-body-md focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none" placeholder="Paste job description here... (Coming Soon)" disabled></textarea>
              <button className="w-full mt-6 bg-secondary text-white font-headline-md py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-secondary/20 disabled:opacity-50" disabled>
                <span className="material-symbols-outlined" data-icon="bolt" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                Start Analysis
              </button>
            </div>
            
            <div className="bg-primary-container text-on-primary-container rounded-xl p-6">
              <h3 className="font-label-caps text-label-caps text-on-primary-container mb-4 opacity-70">AI TIP OF THE DAY</h3>
              <p className="font-headline-md text-headline-md text-white mb-2 italic">"Quantify your impact."</p>
              <p className="font-body-md text-body-md opacity-80">Resumes with specific metrics (e.g., 'increased revenue by 20%') score 45% higher in our AI intelligence audits.</p>
            </div>
          </div>
        </div>

        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="font-headline-lg text-headline-lg">Professional Analysis Suite</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-200 hover:border-secondary transition-colors group">
              <span className="material-symbols-outlined text-secondary text-3xl mb-4 block" data-icon="insights">insights</span>
              <h3 className="font-headline-md text-headline-md mb-2">Keyword Intelligence</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Identify missing industry keywords and technical skills required for your target roles.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-200 hover:border-secondary transition-colors group">
              <span className="material-symbols-outlined text-secondary text-3xl mb-4 block" data-icon="auto_awesome">auto_awesome</span>
              <h3 className="font-headline-md text-headline-md mb-2">AI Optimization</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Get direct rewriting suggestions to improve readability and ATS compatibility scores.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-200 hover:border-secondary transition-colors group">
              <span className="material-symbols-outlined text-secondary text-3xl mb-4 block" data-icon="account_balance">account_balance</span>
              <h3 className="font-headline-md text-headline-md mb-2">Market Benchmarking</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">See how your experience stacks up against current market standards and competitors.</p>
            </div>
          </div>
        </section>
      </main>
      
      <div className="fixed bottom-0 right-0 -z-10 opacity-10">
        <div className="w-96 h-96 bg-secondary-fixed-dim rounded-full blur-[100px]"></div>
      </div>
      <div className="fixed top-20 left-0 -z-10 opacity-10">
        <div className="w-64 h-64 bg-surface-container-highest rounded-full blur-[80px]"></div>
      </div>
    </div>
  );
};

export default Landing;
