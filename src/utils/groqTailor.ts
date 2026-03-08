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
      temperature: 0.4,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  return data.choices[0]?.message?.content ?? '{}';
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
  const system = `You are an expert ATS resume optimizer. Given a candidate's resume as JSON and a job description:
1. Rewrite the summary to directly target the specific role using keywords from the JD
2. Reframe job bullet points using exact action verbs and keywords from the JD
3. Reorder skill tags to surface the most relevant ones first in each group
4. Keep all facts true — never invent companies, roles, or degrees
5. Return ONLY valid JSON matching the EXACT same schema as the input. No markdown fences, no explanation, no extra keys.`;

  const raw = await callGroq(
    system,
    `RESUME JSON:\n${JSON.stringify(resume, null, 2)}\n\nJOB DESCRIPTION:\n${jobDescription}`
  );
  return extractJSON(raw);
}
