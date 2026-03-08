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

  return (
    <div className="app-shell">
      {/* ── CONTROL PANEL ── */}
      <div className="control-panel">
        <div className="control-inner">
          <h2>✨ Resume Tailor</h2>
          <p className="hint">
            Paste a job description and click Tailor to auto-optimise Keerthi's resume for ATS.
          </p>
          <textarea
            className="jd-box"
            placeholder="Paste job description here..."
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            rows={16}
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
              <div className="header-name">{resume.name}</div>
              <div className="header-title">{resume.title}</div>
            </div>
            <div className="contact-block">
              <div>{resume.phone}</div>
              <div>{resume.email}</div>
              <div>{resume.linkedin}</div>
              <div>{resume.location}</div>
            </div>
          </div>

          {/* BODY GRID */}
          <div className="body-grid">

            {/* MAIN COLUMN */}
            <div className="main">

              {/* SUMMARY */}
              <div className="section">
                <div className="section-title">Professional Summary</div>
                <p className="summary-text">{resume.summary}</p>
              </div>

              {/* EXPERIENCE */}
              <div className="section">
                <div className="section-title">Work Experience</div>
                {resume.jobs.map((job, i) => (
                  <div key={i} className="job">
                    <div className="job-header">
                      <div className="job-company">{job.company}</div>
                      <div className="job-date">{job.date}</div>
                    </div>
                    <div className="job-role">{job.role}</div>
                    <div className="job-loc">{job.location}</div>
                    <ul className="bullets">
                      {job.bullets.map((b, j) => (
                        <li key={j} dangerouslySetInnerHTML={{ __html: b }} />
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
                      <strong>{p.title}:</strong> {p.description}
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* SIDEBAR */}
            <div className="sidebar">

              {/* SKILLS */}
              <div className="section">
                <div className="section-title">Technical Skills</div>
                {resume.skillGroups.map((g, i) => (
                  <div key={i} className="skill-group">
                    <div className="skill-category">{g.category}</div>
                    <div className="skill-tags">
                      {g.tags.map((t, j) => (
                        <span key={j} className="tag">{t}</span>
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
                    <div className="edu-degree">{e.degree}</div>
                    <div className="edu-school">{e.school}</div>
                    <div className="edu-meta">{e.meta}</div>
                  </div>
                ))}
              </div>

              {/* ACHIEVEMENTS */}
              <div className="section">
                <div className="section-title">Achievements</div>
                {resume.achievements.map((a, i) => (
                  <div key={i} className="ach-item">{a}</div>
                ))}
              </div>

              {/* LANGUAGES */}
              <div className="section">
                <div className="section-title">Languages</div>
                <div className="lang-list">
                  {resume.languages.map((l, i) => (
                    <span key={i} className="lang-pill">{l}</span>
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
