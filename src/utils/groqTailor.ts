import type { ResumeData } from '../resumeData';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

async function callGroq(system: string, user: string): Promise<string> {
  const res = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.35,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || 'Groq request failed');
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '{}';
}

function extractJSON(raw: string): ResumeData {
  try {
    return JSON.parse(raw);
  } catch {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error('Could not parse AI response as JSON');
  }
}

export async function tailorResume(
  resume: ResumeData,
  jobDescription: string
): Promise<ResumeData> {
  const system = `
You are an expert resume tailoring assistant.

Your job is to edit the candidate's resume content to better match the job description while preserving the exact resume structure, section order, and formatting intent of the existing layout.

Rules:
1. Preserve the same schema and section structure exactly.
2. Do not add new sections.
3. Do not remove existing sections unless the input already has them removed.
4. Keep the resume in a clean ATS-friendly format.
5. Rewrite only the text content inside the existing fields.
6. Use keywords from the job description naturally where relevant.
7. Keep all claims truthful and grounded in the original resume.
8. Improve impact, clarity, and relevance.
9. Do not invent employers, degrees, dates, certifications, or skills that are not supported by the original resume or job description.
10. Return ONLY valid JSON matching the exact same schema as the input. No markdown. No explanation. No extra keys.
11. If a field does not need changes, leave it as-is.

Target layout:
- Header: name, contact details
- Professional Summary
- Work Experience
- Technical Skills
- Education
- Achievements

When editing:
- Keep work experience entries in the same order.
- Keep job titles and company names unless a small wording improvement is necessary and still truthful.
- Strengthen bullet points with measurable impact, action verbs, and JD keywords.
- Keep the skills grouped into the same categories.
- Keep education formatting simple and compact.
`;

  const raw = await callGroq(
    system,
    `RESUME JSON:\n${JSON.stringify(resume, null, 2)}\n\nJOB DESCRIPTION:\n${jobDescription}`
  );

  return extractJSON(raw);
}
