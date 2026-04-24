import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import html2pdf from 'html2pdf.js';

// ─── Live ATS Preview ─────────────────────────────────────────────────────────
const ATSPreview = ({ data }) => {
  const { name, email, phone, linkedin, github, location, summary, experience, education, skills, certifications } = data;
  const contact = [email, phone, location].filter(Boolean);
  const links = [linkedin, github].filter(Boolean);
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", fontSize: '10.5pt', color: '#111', background: '#fff', padding: '52px 56px', minHeight: '100%', lineHeight: '1.55' }}>
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '24pt', fontWeight: '700', margin: '0 0 4px', letterSpacing: '-0.5px', fontFamily: "'Arial', sans-serif" }}>
          {name || <span style={{ color: '#bbb' }}>Your Name</span>}
        </h1>
        {links.length > 0 && <p style={{ margin: '0 0 2px', fontSize: '9.5pt', color: '#444', fontFamily: 'Arial, sans-serif' }}>{links.join(' • ')}</p>}
        <p style={{ margin: 0, fontSize: '9.5pt', color: '#444', fontFamily: 'Arial, sans-serif' }}>{contact.join(' • ')}</p>
      </div>

      {/* Summary */}
      {summary && (
        <section style={{ marginBottom: '18px' }}>
          <h2 style={{ fontSize: '10pt', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 6px', fontFamily: 'Arial, sans-serif', borderBottom: '1.5px solid #111', paddingBottom: '3px' }}>Summary</h2>
          <p style={{ margin: 0, fontSize: '10pt' }}>{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience?.filter(e => e.title || e.company).length > 0 && (
        <section style={{ marginBottom: '18px' }}>
          <h2 style={{ fontSize: '10pt', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 8px', fontFamily: 'Arial, sans-serif', borderBottom: '1.5px solid #111', paddingBottom: '3px' }}>Experience</h2>
          {experience.filter(e => e.title || e.company).map((exp, i) => (
            <div key={i} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '10.5pt', fontFamily: 'Arial, sans-serif' }}>{exp.title}</strong>
                <span style={{ fontSize: '9pt', color: '#555', fontFamily: 'Arial, sans-serif', whiteSpace: 'nowrap', marginLeft: 8 }}>{exp.duration}</span>
              </div>
              {exp.company && <div style={{ fontSize: '10pt', color: '#333', fontFamily: 'Arial, sans-serif', marginBottom: '3px' }}>{exp.company}</div>}
              {exp.bullets?.filter(b => b.trim()).length > 0 && (
                <ul style={{ margin: '4px 0 0', paddingLeft: '18px' }}>
                  {exp.bullets.filter(b => b.trim()).map((b, j) => <li key={j} style={{ fontSize: '10pt', marginBottom: '2px' }}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education?.filter(e => e.degree || e.institution).length > 0 && (
        <section style={{ marginBottom: '18px' }}>
          <h2 style={{ fontSize: '10pt', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 8px', fontFamily: 'Arial, sans-serif', borderBottom: '1.5px solid #111', paddingBottom: '3px' }}>Education</h2>
          {education.filter(e => e.degree || e.institution).map((edu, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div>
                <strong style={{ fontSize: '10.5pt', fontFamily: 'Arial, sans-serif' }}>{edu.degree}</strong>
                {edu.institution && <span style={{ fontSize: '10pt', color: '#333', fontFamily: 'Arial, sans-serif' }}> — {edu.institution}</span>}
                {edu.gpa && <span style={{ fontSize: '9pt', color: '#666', fontFamily: 'Arial, sans-serif' }}> · {edu.gpa}</span>}
              </div>
              <span style={{ fontSize: '9pt', color: '#555', fontFamily: 'Arial, sans-serif', whiteSpace: 'nowrap', marginLeft: 8 }}>{edu.duration}</span>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills?.filter(s => s.trim()).length > 0 && (
        <section style={{ marginBottom: '18px' }}>
          <h2 style={{ fontSize: '10pt', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 6px', fontFamily: 'Arial, sans-serif', borderBottom: '1.5px solid #111', paddingBottom: '3px' }}>Skills</h2>
          <p style={{ margin: 0, fontSize: '10pt' }}>{skills.filter(s => s.trim()).join(' • ')}</p>
        </section>
      )}

      {/* Certs */}
      {certifications?.filter(c => c.trim()).length > 0 && (
        <section>
          <h2 style={{ fontSize: '10pt', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 6px', fontFamily: 'Arial, sans-serif', borderBottom: '1.5px solid #111', paddingBottom: '3px' }}>Certifications</h2>
          <ul style={{ margin: 0, paddingLeft: '18px' }}>
            {certifications.filter(c => c.trim()).map((c, i) => <li key={i} style={{ fontSize: '10pt', marginBottom: '2px' }}>{c}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
};

// ─── Collapsible Section ──────────────────────────────────────────────────────
const Section = ({ title, icon, open, onToggle, count, onAdd, children }) => (
  <div className="mb-2 border border-slate-200 rounded-xl overflow-hidden bg-white">
    <button onClick={onToggle} className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition-colors">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-slate-500 text-base">{icon}</span>
        <span className="font-semibold text-slate-800 text-sm">{title}</span>
        {count !== undefined && <span className="bg-slate-100 text-slate-500 text-xs font-bold px-2 py-0.5 rounded-full">{count}</span>}
      </div>
      <div className="flex items-center gap-2">
        {onAdd && (
          <button onClick={e => { e.stopPropagation(); onAdd(); }} className="text-xs font-bold text-secondary flex items-center gap-1 hover:opacity-70 px-2 py-1 rounded hover:bg-secondary/5">
            <span className="material-symbols-outlined text-sm">add</span> Add
          </button>
        )}
        <span className={`material-symbols-outlined text-slate-400 text-sm transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>expand_more</span>
      </div>
    </button>
    {open && <div className="px-4 pb-4 border-t border-slate-100 pt-3">{children}</div>}
  </div>
);

// ─── Labeled Input ────────────────────────────────────────────────────────────
const LField = ({ label, value, onChange, placeholder, half }) => (
  <div className={half ? 'flex-1 min-w-0' : 'w-full'}>
    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</label>
    <input type="text" value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-secondary focus:bg-white transition-colors" />
  </div>
);

// ─── Empty state data ─────────────────────────────────────────────────────────
const EMPTY = {
  name: '', email: '', phone: '', location: '', linkedin: '', github: '',
  summary: '',
  experience: [{ title: '', company: '', duration: '', bullets: [''] }],
  education: [{ degree: '', institution: '', duration: '', gpa: '' }],
  skills: [],
  certifications: []
};

// ─── Main ─────────────────────────────────────────────────────────────────────
const ResumeBuilder = ({ result }) => {
  const [data, setData] = useState(EMPTY);
  const [open, setOpen] = useState({ personal: true, summary: false, experience: false, education: false, skills: false });
  const [status, setStatus] = useState('idle'); // idle | loading | ready
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const previewRef = useRef(null);

  const toggle = (k) => setOpen(p => ({ ...p, [k]: !p[k] }));
  const set = (field, val) => setData(p => ({ ...p, [field]: val }));

  const setExp = (i, field, val) => setData(p => {
    const e = [...p.experience]; e[i] = { ...e[i], [field]: val }; return { ...p, experience: e };
  });
  const setExpBullet = (i, j, val) => setData(p => {
    const e = [...p.experience]; e[i].bullets[j] = val; return { ...p, experience: e };
  });
  const addExpBullet = (i) => setData(p => {
    const e = [...p.experience]; e[i].bullets.push(''); return { ...p, experience: e };
  });
  const removeExpBullet = (i, j) => setData(p => {
    const e = [...p.experience]; e[i].bullets.splice(j, 1); return { ...p, experience: e };
  });
  const addExp = () => setData(p => ({ ...p, experience: [...p.experience, { title: '', company: '', duration: '', bullets: [''] }] }));

  const setEdu = (i, field, val) => setData(p => {
    const e = [...p.education]; e[i] = { ...e[i], [field]: val }; return { ...p, education: e };
  });
  const addEdu = () => setData(p => ({ ...p, education: [...p.education, { degree: '', institution: '', duration: '', gpa: '' }] }));

  const populate = async () => {
    if (!result?.originalText) { setError('Upload a resume first from the home page.'); return; }
    setError('');
    setStatus('loading'); setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/parse-resume', {
        text: result.originalText,
        suggestions: result.experienceSuggestions || []
      });
      const d = res.data.data;
      setData({
        name: d.name || '', email: d.email || '', phone: d.phone || '',
        location: d.location || '', linkedin: d.linkedin || '', github: d.github || '',
        summary: d.summary || '',
        experience: d.experience?.length ? d.experience.map(e => ({ ...e, bullets: e.bullets?.length ? e.bullets : [''] })) : EMPTY.experience,
        education: d.education?.length ? d.education : EMPTY.education,
        skills: d.skills || [],
        certifications: d.certifications || []
      });
      setOpen({ personal: true, summary: true, experience: true, education: false, skills: false });
      setStatus('ready');
    } catch (e) {
      setError(e.response?.data?.error || 'AI service error. Is Python running?');
      setStatus('idle');
    }
  };

  // Auto-populate on mount — placed here so populate() is already defined
  useEffect(() => {
    if (result?.originalText) populate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const downloadPDF = async () => {
    setDownloading(true);
    try {
      await html2pdf().set({
        margin: 0,
        filename: `${data.name.replace(/\s+/g, '_') || 'resume'}_ATS.pdf`,
        image: { type: 'jpeg', quality: 0.99 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: 'pt', format: 'letter', orientation: 'portrait' }
      }).from(previewRef.current).save();
    } finally { setDownloading(false); }
  };

  return (
    <div className="flex-1 flex flex-col bg-surface overflow-hidden" style={{ height: '100vh' }}>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary">edit_document</span>
          <div>
            <h2 className="font-bold text-slate-900 text-base leading-none">Resume Builder</h2>
            <p className="text-slate-400 text-xs mt-0.5">ATS-optimized · Live preview</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {status === 'loading' && (
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <div className="animate-spin h-4 w-4 rounded-full border-2 border-secondary border-t-transparent"></div>
              Parsing &amp; optimizing resume...
            </div>
          )}
          {status === 'ready' && (
            <span className="text-teal-600 text-sm font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">check_circle</span> Auto-filled with AI optimizations
            </span>
          )}
          {status === 'idle' && !result?.originalText && (
            <span className="text-orange-500 text-sm font-semibold">Upload a resume to auto-fill</span>
          )}
          {status === 'idle' && result?.originalText && (
            <button onClick={populate} className="flex items-center gap-2 text-secondary text-sm font-semibold hover:opacity-70">
              <span className="material-symbols-outlined text-sm">refresh</span> Retry Auto-Fill
            </button>
          )}
          <button onClick={downloadPDF} disabled={downloading} className="flex items-center gap-2 border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-50 disabled:opacity-50">
            <span className="material-symbols-outlined text-sm">download</span>
            {downloading ? 'Exporting...' : 'Download PDF'}
          </button>
        </div>
      </div>

      {error && <div className="bg-red-50 border-b border-red-200 text-red-600 text-sm px-6 py-2">{error}</div>}

      {/* Split Panel */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Form */}
        <div className="w-72 shrink-0 bg-slate-50 border-r border-slate-200 overflow-y-auto p-3">

          {/* Personal Info */}
          <Section title="Personal Info" icon="person" open={open.personal} onToggle={() => toggle('personal')}>
            <div className="space-y-2">
              <LField label="Full Name" value={data.name} onChange={v => set('name', v)} placeholder="Jane Smith" />
              <div className="flex gap-2">
                <LField label="Email" value={data.email} onChange={v => set('email', v)} placeholder="jane@email.com" half />
                <LField label="Phone" value={data.phone} onChange={v => set('phone', v)} placeholder="+91 9999..." half />
              </div>
              <LField label="Location" value={data.location} onChange={v => set('location', v)} placeholder="City, State" />
              <LField label="LinkedIn" value={data.linkedin} onChange={v => set('linkedin', v)} placeholder="linkedin.com/in/..." />
              <LField label="GitHub / Website" value={data.github} onChange={v => set('github', v)} placeholder="github.com/..." />
            </div>
          </Section>

          {/* Summary */}
          <Section title="Summary" icon="subject" open={open.summary} onToggle={() => toggle('summary')}>
            <textarea value={data.summary} onChange={e => set('summary', e.target.value)} rows={5}
              placeholder="Python-focused backend developer with a proven track record..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-secondary resize-none" />
            <p className="text-[10px] text-slate-400 mt-1 text-right">{data.summary.length} chars</p>
          </Section>

          {/* Experience */}
          <Section title="Experience" icon="work" open={open.experience} onToggle={() => toggle('experience')} count={data.experience.length} onAdd={addExp}>
            <div className="space-y-4">
              {data.experience.map((exp, i) => (
                <div key={i} className="border border-slate-200 rounded-xl p-3 bg-white">
                  <p className="text-xs font-bold text-slate-500 mb-2">#{i + 1}</p>
                  <div className="space-y-2">
                    <LField label="Job Title" value={exp.title} onChange={v => setExp(i, 'title', v)} placeholder="Software Engineer" />
                    <LField label="Company" value={exp.company} onChange={v => setExp(i, 'company', v)} placeholder="Google" />
                    <LField label="Duration" value={exp.duration} onChange={v => setExp(i, 'duration', v)} placeholder="Jan 2023 – Present" />
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Bullets</label>
                      {exp.bullets.map((b, j) => (
                        <div key={j} className="flex items-center gap-1 mb-1">
                          <input type="text" value={b} onChange={e => setExpBullet(i, j, e.target.value)}
                            placeholder="Developed scalable APIs..."
                            className="flex-1 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:border-secondary" />
                          <button onClick={() => removeExpBullet(i, j)} className="text-slate-300 hover:text-red-400">
                            <span className="material-symbols-outlined text-sm">close</span>
                          </button>
                        </div>
                      ))}
                      <button onClick={() => addExpBullet(i)} className="text-secondary text-xs font-semibold flex items-center gap-1 mt-1 hover:opacity-70">
                        <span className="material-symbols-outlined text-sm">add</span> Add bullet
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Education */}
          <Section title="Education" icon="school" open={open.education} onToggle={() => toggle('education')} count={data.education.length} onAdd={addEdu}>
            <div className="space-y-4">
              {data.education.map((edu, i) => (
                <div key={i} className="border border-slate-200 rounded-xl p-3 bg-white">
                  <div className="space-y-2">
                    <LField label="Degree" value={edu.degree} onChange={v => setEdu(i, 'degree', v)} placeholder="B.Tech Computer Science" />
                    <LField label="Institution" value={edu.institution} onChange={v => setEdu(i, 'institution', v)} placeholder="IIT Delhi" />
                    <div className="flex gap-2">
                      <LField label="Duration" value={edu.duration} onChange={v => setEdu(i, 'duration', v)} placeholder="2019 – 2023" half />
                      <LField label="GPA" value={edu.gpa} onChange={v => setEdu(i, 'gpa', v)} placeholder="8.5/10" half />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Skills */}
          <Section title="Skills" icon="bolt" open={open.skills} onToggle={() => toggle('skills')}>
            <p className="text-xs text-slate-400 mb-2">Comma-separated list</p>
            <textarea
              value={data.skills.join(', ')}
              onChange={e => set('skills', e.target.value.split(',').map(s => s.trim()))}
              rows={4} placeholder="Python, Django, React, AWS, Docker..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 outline-none focus:border-secondary resize-none"
            />
          </Section>
        </div>

        {/* Right: Live Preview */}
        <div className="flex-1 bg-slate-200 overflow-y-auto p-8">
          <div className="bg-white shadow-xl mx-auto" style={{ maxWidth: '680px', minHeight: '900px' }}>
            <div ref={previewRef}>
              <ATSPreview data={data} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
