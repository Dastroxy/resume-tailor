import React, { useState } from 'react';
import { defaultResume } from './resumeData';
import type { ResumeData } from './resumeData';
import { tailorResume } from './utils/groqTailor';
import './App.css';

export default function App() {
  const [resume, setResume] = useState<ResumeData>(defaultResume);
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTailor = async () => {
    if (!jd.trim()) return alert('Please paste a job description first.');
    setLoading(true);
    try {
      const tailored = await tailorResume(resume, jd);
      setResume(tailored);
    } catch (e: any) {
      alert('Error: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    const { default: html2pdf } = await import('html2pdf.js');
    const element = document.getElementById('resume-page');
    if (!element) return;
    html2pdf()
      .set({
        margin: 0,
        filename: 'Keerthi_Mannem_Resume.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: {
          scale: 3,
          useCORS: true,
          scrollY: 0,
          windowWidth: element.scrollWidth,
          windowHeight: element.scrollHeight,
        },
        jsPDF: {
          unit: 'px',
          format: [element.scrollWidth, element.scrollHeight],
          orientation: 'portrait',
        },
      })
      .from(element)
      .save();
  };

  // Helper — editable span that syncs back to state on blur
  const E = ({
    value,
    onSave,
    className,
    block = false,
  }: {
    value: string;
    onSave: (v: string) => void;
    className?: string;
    block?: boolean;
  }) => {
    const Tag = block ? 'div' : 'span';
    return (
      <Tag
        contentEditable
        suppressContentEditableWarning
        className={`${className ?? ''} editable`}
        onBlur={(e) => onSave(e.currentTarget.textContent ?? '')}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    );
  };

  const updateJob = (i: number, key: keyof ResumeData['jobs'][0], val: any) => {
    const jobs = [...resume.jobs];
    jobs[i] = { ...jobs[i], [key]: val };
    setResume({ ...resume, jobs });
  };

  const updateBullet = (jobIdx: number, bulletIdx: number, val: string) => {
    const jobs = [...resume.jobs];
    jobs[jobIdx].bullets[bulletIdx] = val;
    setResume({ ...resume, jobs });
  };

  const updateProject = (i: number, key: 'title' | 'description', val: string) => {
    const projects = [...resume.projects];
    projects[i] = { ...projects[i], [key]: val };
    setResume({ ...resume, projects });
  };

  const updateEdu = (i: number, key: keyof ResumeData['education'][0], val: string) => {
    const education = [...resume.education];
    education[i] = { ...education[i], [key]: val };
    setResume({ ...resume, education });
  };

  return (
    <div className="app-shell">
      {/* ── CONTROL PANEL ── */}
      <div className="control-panel">
        <div className="control-inner">
          <h2>✨ Resume Tailor</h2>
          <p className="hint">
            Paste a job description and click Tailor to auto-optimise Keerthi's resume for ATS.
          </p>
          <p className="hint" style={{ color: '#89dceb' }}>
            💡 Click any text in the preview to edit it directly.
          </p>
          <textarea
            className="jd-box"
            placeholder="Paste job description here..."
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            rows={14}
          />
          <button className="btn-tailor" onClick={handleTailor} disabled={loading}>
            {loading ? '⏳ Tailoring...' : '🎯 Tailor Resume'}
          </button>
          <button className="btn-reset" onClick={() => setResume(defaultResume)}>
            ↺ Reset to Default
          </button>
          <hr />
          <button className="btn-download" onClick={handleDownload}>
            ⬇ Download PDF
          </button>
          <p className="hint">Downloads as one continuous single-page PDF.</p>
        </div>
      </div>

      {/* ── RESUME PREVIEW ── */}
      <div className="preview-area">
        <div className="page" id="resume-page">

          {/* HEADER */}
          <div className="header">
            <div>
              <E
                value={resume.name}
                onSave={(v) => setResume({ ...resume, name: v })}
                className="header-name"
                block
              />
              <E
                value={resume.title}
                onSave={(v) => setResume({ ...resume, title: v })}
                className="header-title"
                block
              />
            </div>
            <div className="contact-block">
              <E value={resume.phone} onSave={(v) => setResume({ ...resume, phone: v })} block />
              <E value={resume.email} onSave={(v) => setResume({ ...resume, email: v })} block />
              <E value={resume.linkedin} onSave={(v) => setResume({ ...resume, linkedin: v })} block />
              <E value={resume.location} onSave={(v) => setResume({ ...resume, location: v })} block />
            </div>
          </div>

          {/* BODY GRID */}
          <div className="body-grid">

            {/* MAIN COLUMN */}
            <div className="main">

              {/* SUMMARY */}
              <div className="section">
                <div className="section-title">Professional Summary</div>
                <E
                  value={resume.summary}
                  onSave={(v) => setResume({ ...resume, summary: v })}
                  className="summary-text"
                  block
                />
              </div>

              {/* EXPERIENCE */}
              <div className="section">
                <div className="section-title">Work Experience</div>
                {resume.jobs.map((job, i) => (
                  <div key={i} className="job">
                    <div className="job-header">
                      <E
                        value={job.company}
                        onSave={(v) => updateJob(i, 'company', v)}
                        className="job-company"
                      />
                      <E
                        value={job.date}
                        onSave={(v) => updateJob(i, 'date', v)}
                        className="job-date"
                      />
                    </div>
                    <E
                      value={job.role}
                      onSave={(v) => updateJob(i, 'role', v)}
                      className="job-role"
                      block
                    />
                    <E
                      value={job.location}
                      onSave={(v) => updateJob(i, 'location', v)}
                      className="job-loc"
                      block
                    />
                    <ul className="bullets">
                      {job.bullets.map((b, j) => (
                        <li key={j}>
                          <E
                            value={b}
                            onSave={(v) => updateBullet(i, j, v)}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* PROJECTS */}
              <div className="section">
                <div className="section-title">Key Projects & Contributions</div>
                <ul className="bullets">
                  {resume.projects.map((p, i) => (
                    <li key={i}>
                      <E
                        value={p.title}
                        onSave={(v) => updateProject(i, 'title', v)}
                        className="project-title"
                      />
                      {': '}
                      <E
                        value={p.description}
                        onSave={(v) => updateProject(i, 'description', v)}
                      />
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* SIDEBAR */}
            <div className="sidebar">

              {/* SKILLS — tags are individually editable */}
              <div className="section">
                <div className="section-title">Technical Skills</div>
                {resume.skillGroups.map((g, i) => (
                  <div key={i} className="skill-group">
                    <E
                      value={g.category}
                      onSave={(v) => {
                        const skillGroups = [...resume.skillGroups];
                        skillGroups[i] = { ...skillGroups[i], category: v };
                        setResume({ ...resume, skillGroups });
                      }}
                      className="skill-category"
                      block
                    />
                    <div className="skill-tags">
                      {g.tags.map((t, j) => (
                        <E
                          key={j}
                          value={t}
                          onSave={(v) => {
                            const skillGroups = [...resume.skillGroups];
                            skillGroups[i].tags[j] = v;
                            setResume({ ...resume, skillGroups });
                          }}
                          className="tag"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* EDUCATION */}
              <div className="section">
                <div className="section-title">Education</div>
                {resume.education.map((e, i) => (
                  <div key={i} className="edu-item">
                    <E
                      value={e.degree}
                      onSave={(v) => updateEdu(i, 'degree', v)}
                      className="edu-degree"
                      block
                    />
                    <E
                      value={e.school}
                      onSave={(v) => updateEdu(i, 'school', v)}
                      className="edu-school"
                      block
                    />
                    <E
                      value={e.meta}
                      onSave={(v) => updateEdu(i, 'meta', v)}
                      className="edu-meta"
                      block
                    />
                  </div>
                ))}
              </div>

              {/* ACHIEVEMENTS */}
              <div className="section">
                <div className="section-title">Achievements</div>
                {resume.achievements.map((a, i) => (
                  <E
                    key={i}
                    value={a}
                    onSave={(v) => {
                      const achievements = [...resume.achievements];
                      achievements[i] = v;
                      setResume({ ...resume, achievements });
                    }}
                    className="ach-item"
                    block
                  />
                ))}
              </div>

              {/* LANGUAGES */}
              <div className="section">
                <div className="section-title">Languages</div>
                <div className="lang-list">
                  {resume.languages.map((l, i) => (
                    <E
                      key={i}
                      value={l}
                      onSave={(v) => {
                        const languages = [...resume.languages];
                        languages[i] = v;
                        setResume({ ...resume, languages });
                      }}
                      className="lang-pill"
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
