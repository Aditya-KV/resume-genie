import React, { useState } from 'react';
import axios from 'axios';
import html2pdf from 'html2pdf.js';
import TopHeader from './TopHeader';

const AnalysisFeedback = ({ result }) => {
  const score = result?.overallScore || 85;
  const keywords = result?.keywords || { detected: 18, total: 20 };
  const impact = result?.impactMetrics || { missingBlocks: 2, totalBlocks: 4 };
  const initialSuggestions = result?.experienceSuggestions || [];

  const [openSections, setOpenSections] = useState({
    experience: true,
    technical: false,
    education: false
  });

  const [activeSuggestions, setActiveSuggestions] = useState(initialSuggestions);

  // Cover Letter State
  const [showCoverModal, setShowCoverModal] = useState(false);
  const [coverRole, setCoverRole] = useState('');
  const [coverCompany, setCoverCompany] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loadingCover, setLoadingCover] = useState(false);

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const dismissSuggestion = (index) => {
    setActiveSuggestions(prev => prev.filter((_, i) => i !== index));
  };

  const applySuggestion = (index) => {
    setActiveSuggestions(prev => prev.filter((_, i) => i !== index));
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('report-content');
    const opt = {
      margin: 0.5,
      filename: 'resume_genie_analysis.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const handleGenerateCoverLetter = async () => {
    setLoadingCover(true);
    try {
      const res = await axios.post('http://localhost:5000/api/cover-letter', {
        text: result?.originalText || "Candidate is a highly skilled software engineer...",
        targetRole: coverRole || 'the open position',
        targetCompany: coverCompany || 'your company'
      });
      setCoverLetter(res.data.data);
    } catch (err) {
      setCoverLetter("Failed to generate cover letter. Ensure the backend AI service is running.");
    } finally {
      setLoadingCover(false);
    }
  };

  return (
    <div className="flex-1 bg-surface overflow-y-auto relative">
      <div id="report-content" className="p-8">
        <TopHeader title="Analysis Feedback" subtitle="Refining your profile for FAANG opportunities based on AI insights." />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-4">
          {/* Score Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 flex flex-col items-center justify-center text-center">
            <div className="relative w-32 h-32 flex items-center justify-center mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-slate-100" cx="64" cy="64" fill="transparent" r="56" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-secondary transition-all duration-1000" cx="64" cy="64" fill="transparent" r="56" stroke="currentColor" strokeDasharray="351.85" strokeDashoffset={351.85 - (351.85 * score) / 100} strokeWidth="8" strokeLinecap="round"></circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">{score}</span>
              </div>
            </div>
            <h3 className="font-bold text-slate-900 mb-1">Overall Score</h3>
            <p className="text-sm text-slate-500">Your profile is in the top {score >= 80 ? '15%' : score >= 60 ? '40%' : '75%'} of candidates for this role.</p>
          </div>

          {/* Keywords Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">settings_suggest</span>
              </div>
              {keywords.detected >= keywords.total * 0.8 ? (
                <span className="bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Optimized</span>
              ) : (
                <span className="bg-orange-50 text-orange-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Needs Attention</span>
              )}
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Keywords</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {keywords.detected}/{keywords.total} critical industry keywords detected in your experience section.
            </p>
          </div>

          {/* Impact Metrics Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              {impact.missingBlocks > 0 ? (
                <span className="bg-orange-50 text-orange-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Needs Attention</span>
              ) : (
                <span className="bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Optimized</span>
              )}
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Impact Metrics</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {impact.missingBlocks > 0 
                ? `Quantifiable achievements are missing in ${impact.missingBlocks} of ${impact.totalBlocks} experience blocks.`
                : `All ${impact.totalBlocks} experience blocks contain strong quantifiable impact.`}
            </p>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 mb-8">
          
          {/* Professional Experience */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300">
            <div 
              className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 cursor-pointer hover:bg-slate-50"
              onClick={() => toggleSection('experience')}
            >
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-slate-600">work</span>
                <div>
                  <h3 className="font-bold text-slate-900">Professional Experience</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mt-0.5">{impact.totalBlocks} Entries Analyzed</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {activeSuggestions.length > 0 ? (
                  <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Needs Attention</span>
                ) : (
                  <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">Optimized</span>
                )}
                <button className="text-secondary text-sm font-semibold flex items-center gap-1">
                  View Suggestions <span className={`material-symbols-outlined text-sm transition-transform duration-300 ${openSections.experience ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
              </div>
            </div>
            
            {openSections.experience && (
              <div className="p-6 bg-white animate-in slide-in-from-top-2 fade-in duration-300">
                {activeSuggestions.length > 0 ? (
                  activeSuggestions.map((sug, i) => (
                    <div key={i} className="mb-6 last:mb-0 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Current Text</h4>
                          <div className="p-4 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm italic h-full">
                            "{sug.originalText}"
                          </div>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-secondary uppercase tracking-widest mb-2 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">auto_awesome</span> AI Suggested
                          </h4>
                          <div className="p-4 rounded-xl border border-secondary/20 bg-secondary/5 text-slate-900 text-sm font-medium h-full">
                            {sug.suggestedText}
                            <div className="mt-2 text-xs text-secondary font-bold bg-white/50 inline-block px-2 py-1 rounded">Reason: {sug.reason}</div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2" data-html2canvas-ignore="true">
                        <button onClick={() => applySuggestion(i)} className="bg-secondary text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:opacity-90 transition-opacity flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm">done</span> Apply Change
                        </button>
                        <button onClick={() => dismissSuggestion(i)} className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-50 flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm">close</span> Dismiss
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center text-teal-500 mb-4">
                      <span className="material-symbols-outlined text-3xl">task_alt</span>
                    </div>
                    <h4 className="font-bold text-slate-900">All Suggestions Resolved</h4>
                    <p className="text-sm text-slate-500 max-w-sm mt-2">Your professional experience section is highly optimized and ready for ATS parsing.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Technical Skills */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300">
            <div 
              className="p-6 flex justify-between items-center cursor-pointer hover:bg-slate-50"
              onClick={() => toggleSection('technical')}
            >
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-slate-600">bolt</span>
                <div>
                  <h3 className="font-bold text-slate-900">Technical Skills</h3>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mt-0.5">{keywords.detected} Skills Detected</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">Optimized</span>
                <button className="text-slate-400 text-sm font-semibold flex items-center gap-1">
                  View Details <span className={`material-symbols-outlined text-sm transition-transform duration-300 ${openSections.technical ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
              </div>
            </div>
            {openSections.technical && (
              <div className="p-6 border-t border-slate-100 bg-slate-50 animate-in slide-in-from-top-2 fade-in duration-300">
                <p className="text-sm text-slate-600 mb-4">The detected skills map well to the target role requirements.</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-slate-900 rounded-2xl p-8 flex flex-col justify-center relative overflow-hidden" data-html2canvas-ignore="true">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[80px] -ml-32 -mb-32"></div>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-white text-xl font-bold mb-4">Ready to reach for the next level?</h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Our AI has identified strong alignments. Use your optimized resume to automatically generate a highly tailored cover letter.
            </p>
            <div className="flex gap-4">
              <button onClick={() => setShowCoverModal(true)} className="bg-white text-slate-900 font-bold px-6 py-3 rounded-xl hover:bg-slate-100 transition-colors shadow-lg shadow-white/10 flex items-center gap-2">
                <span className="material-symbols-outlined">edit_document</span> Generate Cover Letter
              </button>
              <button onClick={handleDownloadPDF} className="bg-slate-800 text-white border border-slate-700 font-bold px-6 py-3 rounded-xl hover:bg-slate-700 transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined">download</span> Download PDF
              </button>
            </div>
          </div>
        </div>

        <div className="h-12"></div>
      </div>

      {/* Cover Letter Modal */}
      {showCoverModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">auto_awesome</span> Cover Letter Generator
              </h2>
              <button onClick={() => setShowCoverModal(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              {!coverLetter && !loadingCover ? (
                <div className="space-y-4">
                  <p className="text-slate-600 text-sm">Enter the specific role and company you are targeting to generate a hyper-personalized cover letter.</p>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Target Role (e.g. Senior Frontend Engineer)</label>
                    <input type="text" value={coverRole} onChange={e => setCoverRole(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-secondary focus:border-secondary outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Target Company (e.g. Google)</label>
                    <input type="text" value={coverCompany} onChange={e => setCoverCompany(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-secondary focus:border-secondary outline-none" />
                  </div>
                  <button onClick={handleGenerateCoverLetter} className="w-full bg-secondary text-white font-bold py-3 rounded-xl mt-4 hover:opacity-90">
                    Generate with AI
                  </button>
                </div>
              ) : loadingCover ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary mb-4"></div>
                  <p className="text-slate-500 font-medium animate-pulse">Drafting professional cover letter...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed font-serif">
                    {coverLetter}
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => navigator.clipboard.writeText(coverLetter)}
                      className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm">content_copy</span> Copy to Clipboard
                    </button>
                    <button 
                      onClick={() => { setCoverLetter(''); setCoverRole(''); setCoverCompany(''); }}
                      className="bg-slate-100 text-slate-600 font-bold py-3 px-6 rounded-xl hover:bg-slate-200"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AnalysisFeedback;
