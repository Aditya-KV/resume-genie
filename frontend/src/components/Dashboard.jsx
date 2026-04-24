import React from 'react';
import TopHeader from './TopHeader';

const Dashboard = ({ result }) => {
  const score = result?.overallScore || result?.atsScore || 0;
  const matchCount = result?.skills ? result.skills.length + (result.strengths ? result.strengths.length : 0) : 0;
  const missingCount = result?.weaknesses ? result.weaknesses.length : 0;
  
  const skills = result?.skills || [];
  const strengths = result?.strengths || [];
  const weaknesses = result?.weaknesses || [];
  const suggestions = result?.suggestions || [];

  return (
    <div className="flex-1 p-8 bg-surface overflow-y-auto">
      <TopHeader title="Job Match Analysis" subtitle={result?.fileName || 'Resume'} />
      
      <div className="w-full space-y-6">
        {/* Match Score Section */}
        <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-[0px_4px_20px_rgba(15,23,42,0.05)] flex flex-col md:flex-row items-center gap-12">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-slate-100" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
              <circle className="text-secondary transition-all duration-1000" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset={552.92 - (552.92 * score) / 100} strokeWidth="12"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-headline-xl text-headline-xl text-primary">{score}%</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant">Match Score</span>
            </div>
          </div>
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h3 className="font-headline-lg text-headline-lg text-primary">{score > 80 ? 'Highly Compatible' : score > 50 ? 'Moderate Match' : 'Needs Improvement'}</h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {result?.summary || "Your profile is a strong match for this role. We've identified matching key skills."}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-tertiary-fixed text-on-tertiary-container rounded-full">
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-label-caps text-label-caps">{matchCount} Insights</span>
              </div>
              {missingCount > 0 && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-error-container text-on-error-container rounded-full">
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                  <span className="font-label-caps text-label-caps">{missingCount} Weaknesses</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: User Resume Keywords */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-headline-md text-headline-md">Resume Insights</h4>
              <span className="font-label-caps text-label-caps text-on-surface-variant">Active Resume: {result?.fileName}</span>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-[0px_4px_20px_rgba(15,23,42,0.05)] min-h-[500px]">
              <div className="space-y-6">
                <div>
                  <h5 className="font-label-caps text-label-caps text-on-surface-variant mb-4">Identified Skills</h5>
                  <div className="flex flex-wrap gap-2">
                    {skills.length > 0 ? skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-data-mono text-data-mono text-on-surface flex items-center gap-2">
                        {skill} <span className="material-symbols-outlined text-tertiary-fixed-dim text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                      </span>
                    )) : <span className="text-sm text-slate-500">No specific skills listed.</span>}
                  </div>
                </div>
                
                <div className="p-4 bg-surface-container-low rounded-lg border-l-4 border-secondary">
                  <p className="font-body-md text-body-md italic text-on-surface-variant">
                    "AI Tip: Focus on highlighting specific metrics related to your strongest skills to further boost your ATS score."
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h5 className="font-label-caps text-label-caps text-on-surface-variant">Strengths</h5>
                  <ul className="list-disc pl-5 font-body-md text-body-md text-on-surface-variant space-y-2">
                    {strengths.length > 0 ? strengths.map((s, i) => <li key={i}>{s}</li>) : <li className="text-slate-500">None identified.</li>}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Market / Weaknesses */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-headline-md text-headline-md">Areas for Improvement</h4>
              <span className="font-label-caps text-label-caps text-on-surface-variant">AI Analysis</span>
            </div>
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-[0px_4px_20px_rgba(15,23,42,0.05)] min-h-[500px]">
              <div className="space-y-6">
                <div>
                  <h5 className="font-label-caps text-label-caps text-on-surface-variant mb-4">Identified Weaknesses</h5>
                  <div className="space-y-3">
                    {weaknesses.map((w, i) => (
                      <div key={i} className="flex items-start justify-between p-3 bg-error/5 rounded-lg border border-error-container/40">
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-error mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
                          <span className="font-data-mono text-data-mono">{w}</span>
                        </div>
                      </div>
                    ))}
                    {weaknesses.length === 0 && (
                      <div className="p-3 bg-tertiary/5 rounded-lg border border-tertiary-fixed-dim/20">
                        <span className="font-data-mono text-data-mono text-on-tertiary-container">No major weaknesses detected!</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-100">
                  <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-200 rounded-xl text-on-surface-variant hover:border-secondary hover:text-secondary transition-all group">
                    <span className="material-symbols-outlined group-hover:animate-pulse">auto_fix_high</span>
                    <span className="font-data-mono text-data-mono">Generate Resume Tailoring Plan</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Actions Section */}
        {suggestions.length > 0 && (
          <div className="space-y-4">
            <h4 className="font-headline-md text-headline-md">AI Action Recommendations</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {suggestions.map((sug, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-secondary transition-all shadow-[0px_4px_20px_rgba(15,23,42,0.05)]">
                  <div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center text-secondary mb-4">
                    <span className="material-symbols-outlined">edit_note</span>
                  </div>
                  <h5 className="font-headline-md text-headline-md mb-2">Suggestion {i+1}</h5>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">{sug}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
      </div>
      <div className="h-12"></div>
    </div>
  );
};

export default Dashboard;
