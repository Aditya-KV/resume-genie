import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import TopHeader from './TopHeader';

const AnalysisDashboard = ({ result }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Use mock data if result is not fully populated yet
  const score = result?.overallScore || 78;
  
  const radarData = [
    { subject: 'Leadership', A: result?.radarChart?.leadership || 80, fullMark: 100 },
    { subject: 'Product Design', A: result?.radarChart?.productDesign || 90, fullMark: 100 },
    { subject: 'Strategy', A: result?.radarChart?.strategy || 70, fullMark: 100 },
    { subject: 'Research', A: result?.radarChart?.research || 60, fullMark: 100 },
    { subject: 'AI/ML', A: result?.radarChart?.aiMl || 50, fullMark: 100 },
  ];

  const skillAlignment = result?.skillAlignment || [
    { name: 'Strategic Vision', score: 92 },
    { name: 'UI Architecture', score: 88 },
    { name: 'Data Analysis', score: 42 }
  ];

  const strengths = result?.keyStrengths || [
    { title: 'Quantifiable Impact', description: 'Excellent use of metrics to demonstrate project success and business value.' },
    { title: 'Experience Density', description: 'Your role descriptions contain a high density of relevant industry keywords.' }
  ];

  const recommendations = result?.aiRecommendations || [
    { title: 'Action Verbs', description: '3 descriptions start with passive language. Swap "Responsible for" with "Spearheaded".' },
    { title: 'Technical Gaps', description: 'Missing keywords: "Design Systems", "Prototyping", "User Interviews".' }
  ];

  const filteredStrengths = strengths.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredRecommendations = recommendations.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.description.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredSkills = skillAlignment.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const history = [
    { filename: 'Product_Designer_V4.pdf', date: 'May 12, 2024', score: 78, status: 'Current' },
    { filename: 'Resume_Draft_Final.docx', date: 'Apr 28, 2024', score: 64, status: 'Archived' }
  ];

  return (
    <div className="flex-1 p-8 bg-surface overflow-y-auto">
      <TopHeader 
        title="Analysis Dashboard" 
        subtitle="Your resume was last updated 2 hours ago. Here's how it compares to the current market." 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        
        {/* Overall Score */}
        <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-slate-200 p-8 flex flex-col items-center justify-center">
          <h3 className="font-bold text-slate-500 text-xs tracking-widest uppercase mb-8">Overall Score</h3>
          <div className="relative w-48 h-48 flex items-center justify-center mb-8">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-slate-100" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12"></circle>
              <circle className="text-secondary" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset={552.92 - (552.92 * score) / 100} strokeWidth="12" strokeLinecap="round"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold text-slate-900">{score}</span>
              <span className="text-slate-400 text-sm">/ 100</span>
            </div>
          </div>
          <div className={`text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1 ${score >= 75 ? 'bg-teal-100 text-teal-800' : score >= 55 ? 'bg-yellow-100 text-yellow-800' : 'bg-orange-100 text-orange-800'}`}>
            <span className="material-symbols-outlined text-sm">trending_up</span>
            {score >= 85 ? 'TOP 10% IN YOUR FIELD' : score >= 75 ? 'TOP 20% IN YOUR FIELD' : score >= 60 ? 'TOP 40% IN YOUR FIELD' : score >= 45 ? 'DEVELOPING PROFILE' : 'NEEDS IMPROVEMENT'}
          </div>
        </div>

        {/* Skill Alignment */}
        <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Skill Alignment</h3>
              <p className="text-sm text-slate-500">Targeting: Senior Product Designer roles</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[300px]">
            {/* Radar Chart */}
            <div className="h-full w-full min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Skills" dataKey="A" stroke="#712ae2" strokeWidth={3} fill="#712ae2" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Progress Bars */}
            <div className="flex flex-col justify-center space-y-6">
              {filteredSkills.length > 0 ? filteredSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-semibold text-slate-700">{skill.name}</span>
                    <span className={`text-sm font-bold ${skill.score >= 80 ? 'text-teal-500' : 'text-red-500'}`}>{skill.score}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${skill.score >= 80 ? 'bg-secondary' : 'bg-red-600'}`} style={{ width: `${skill.score}%` }}></div>
                  </div>
                </div>
              )) : <p className="text-sm text-slate-500 italic">No strengths match your search.</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Key Strengths */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-teal-600">star</span> Key Strengths
          </h3>
          <div className="space-y-4">
            {filteredStrengths.length > 0 ? filteredStrengths.map((item, i) => (
              <div key={i} className="bg-teal-50/50 border border-teal-100 rounded-lg p-4 flex gap-4">
                <div className="w-8 h-8 rounded-md bg-white border border-teal-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-teal-600 text-sm">check_circle</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            )) : <p className="text-sm text-slate-500 italic">No strengths match your search.</p>}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">electric_bolt</span> AI Recommendations
          </h3>
          <div className="space-y-4">
            {filteredRecommendations.length > 0 ? filteredRecommendations.map((item, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 rounded-lg p-4 flex gap-4">
                <div className="w-8 h-8 rounded-md bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary text-sm">auto_fix</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            )) : <p className="text-sm text-slate-500 italic">No strengths match your search.</p>}
          </div>
        </div>
      </div>

      {/* Analysis History */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-900">Analysis History</h3>
          <button className="text-secondary text-sm font-semibold hover:underline">View All Activity</button>
        </div>
        <table className="w-full text-left text-sm text-slate-600">
          <thead>
            <tr className="text-xs font-bold tracking-wider text-slate-400 uppercase border-b border-slate-100">
              <th className="pb-4 font-semibold">Filename</th>
              <th className="pb-4 font-semibold">Date</th>
              <th className="pb-4 font-semibold">Score</th>
              <th className="pb-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {history.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="py-4 flex items-center gap-2 font-medium text-slate-700">
                  <span className="material-symbols-outlined text-slate-400 text-lg">description</span>
                  {row.filename}
                </td>
                <td className="py-4">{row.date}</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${row.score > 70 ? 'bg-teal-100 text-teal-800' : 'bg-orange-100 text-orange-800'}`}>
                    {row.score}/100
                  </span>
                </td>
                <td className="py-4">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <span className={`w-1.5 h-1.5 rounded-full ${row.status === 'Current' ? 'bg-teal-500' : 'bg-slate-300'}`}></span>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="h-12"></div>
    </div>
  );
};

export default AnalysisDashboard;
