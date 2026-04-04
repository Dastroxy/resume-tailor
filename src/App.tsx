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
    if (!jd.trim()) {
      alert('Please paste a job description first.');
      return;
    }

    setLoading(true);
    try {
      const tailored = await tailorResume(resume, jd);
      setResume(tailored);
    } catch (e: any) {
      alert('Error: ' + (e?.message || 'Failed to tailor resume'));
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

  const E = ({
    value,
    onSave,
    className = '',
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
        className={`editable ${className}`.trim()}
        onBlur={(e) => onSave(e.currentTarget.textContent ?? '')}
      >
        {value}
      </Tag>
    );
  };

  const updateJob = (
    idx: number,
    key: 'org' | 'date' | 'title' | 'location',
    value: string
  ) => {
    const jobs = [...resume.jobs];
    jobs[idx] = { ...jobs[idx], [key]: value };
    setResume({ ...resume, jobs });
  };

  const updateBullet = (jobIdx: number, bulletIdx: number, value: string) => {
    const jobs = [...resume.jobs];
    jobs[jobIdx] = {
      ...jobs[jobIdx],
      bullets: jobs[jobIdx].bullets.map((b, i) => (i === bulletIdx ? value : b)),
    };
    setResume({ ...resume, jobs });
  };

  const updateSkill = (
    group: keyof ResumeData['skills'],
    idx: number,
    value: string
  ) => {
    const skills = {
      ...resume.skills,
      [group]: resume.skills[group].map((item, i) => (i === idx ? value : item)),
    };
    setResume({ ...resume, skills });
  };

  const updateEducation = (
    idx: number,
    key: 'school' | 'degree' | 'date' | 'gpa',
    value: string
  ) => {
    const education = [...resume.education];
    education[idx] = { ...education[idx], [key]: value };
    setResume({ ...resume, education });
  };

  const updateAchievement = (idx: number, value: string) => {
    const achievements = resume.achievements.map((item, i) =>
      i === idx ? value : item
    );
    setResume({ ...resume, achievements });
  };

  return (
    <div className="app-shell">
      <div className="control-panel">
        <div className="control-inner">
          <h2>✨ Resume Tailor</h2>
          <p className="hint">
            Paste a job description and click Tailor to update the resume.
          </p>
          <p className="hint" style={{ color: '#89dceb' }}>
            💡 Click any text in the preview to edit it directly.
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

          <p className="hint">
            Downloads as one continuous PDF matching the preview.
          </p>
        </div>
      </div>

      <div className="preview-area">
        <div className="page" id="resume-page">
          <div className="header">
            <h1>
              <E
                value={resume.name}
                onSave={(v) => setResume({ ...resume, name: v })}
              />
            </h1>

            <div className="contact">
              <E
                value={resume.phone}
                onSave={(v) => setResume({ ...resume, phone: v })}
              />
              <span>|</span>
              <E
                value={resume.email}
                onSave={(v) => setResume({ ...resume, email: v })}
              />
              <span>|</span>
              <E
                value={resume.linkedin}
                onSave={(v) => setResume({ ...resume, linkedin: v })}
              />
              <span>|</span>
              <E
                value={resume.location}
                onSave={(v) => setResume({ ...resume, location: v })}
              />
            </div>
          </div>

          <hr className="divider" />

          <section className="summary">
            <h2>Professional Summary</h2>
            <E
              value={resume.summary}
              onSave={(v) => setResume({ ...resume, summary: v })}
              block
            />
          </section>

          <section>
            <h2>Work Experience</h2>

            {resume.jobs.map((job, i) => (
              <div className="entry" key={i}>
                <div className="entry-header">
                  <E
                    value={job.org}
                    onSave={(v) => updateJob(i, 'org', v)}
                    className="org"
                  />
                  <E
                    value={job.date}
                    onSave={(v) => updateJob(i, 'date', v)}
                    className="date"
                  />
                </div>

                <div className="entry-sub">
                  <E
                    value={job.title}
                    onSave={(v) => updateJob(i, 'title', v)}
                  />
                  <E
                    value={job.location}
                    onSave={(v) => updateJob(i, 'location', v)}
                    className="loc"
                  />
                </div>

                <ul>
                  {job.bullets.map((bullet, j) => (
                    <li key={j}>
                      <E
                        value={bullet}
                        onSave={(v) => updateBullet(i, j, v)}
                        block
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2>Technical Skills</h2>

            <div className="skill-row">
              <strong>Analytics &amp; Visualization:</strong>{' '}
              {resume.skills.analytics.map((skill, i) => (
                <React.Fragment key={i}>
                  <E
                    value={skill}
                    onSave={(v) => updateSkill('analytics', i, v)}
                  />
                  {i < resume.skills.analytics.length - 1 ? ', ' : ''}
                </React.Fragment>
              ))}
            </div>

            <div className="skill-row">
              <strong>Governance &amp; Pipelines:</strong>{' '}
              {resume.skills.governance.map((skill, i) => (
                <React.Fragment key={i}>
                  <E
                    value={skill}
                    onSave={(v) => updateSkill('governance', i, v)}
                  />
                  {i < resume.skills.governance.length - 1 ? ', ' : ''}
                </React.Fragment>
              ))}
            </div>

            <div className="skill-row">
              <strong>Soft Skills:</strong>{' '}
              {resume.skills.soft.map((skill, i) => (
                <React.Fragment key={i}>
                  <E
                    value={skill}
                    onSave={(v) => updateSkill('soft', i, v)}
                  />
                  {i < resume.skills.soft.length - 1 ? ', ' : ''}
                </React.Fragment>
              ))}
            </div>
          </section>

          <section>
            <h2>Education</h2>

            {resume.education.map((edu, i) => (
              <div key={i}>
                <div className="edu-header">
                  <span className="school">
                    <E
                      value={`${edu.school} — ${edu.degree}`}
                      onSave={(v) => {
                        const parts = v.split('—');
                        const school = parts[0]?.trim() ?? edu.school;
                        const degree =
                          parts.slice(1).join('—').trim() || edu.degree;
                        updateEducation(i, 'school', school);
                        updateEducation(i, 'degree', degree);
                      }}
                    />
                  </span>

                  <E
                    value={edu.date}
                    onSave={(v) => updateEducation(i, 'date', v)}
                    className="date"
                  />
                </div>

                <div className="edu-sub">
                  <E
                    value={edu.gpa}
                    onSave={(v) => updateEducation(i, 'gpa', v)}
                  />
                </div>
              </div>
            ))}
          </section>

          <section>
            <h2>Achievements</h2>

            <ul>
              {resume.achievements.map((achievement, i) => (
                <li key={i}>
                  <E
                    value={achievement}
                    onSave={(v) => updateAchievement(i, v)}
                    block
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
