// Özet profilleri ve istemleri. Hem tarayıcıda hem Cloudflare fonksiyonunda (functions/api/summarize.ts) kullanılır;
// bu yüzden DOM'a ya da tarayıcıya bağımlı hiçbir şey içermez.

export type ProfileId = 'actions' | 'executive' | 'client' | 'minutes' | 'keypoints' | 'study' | 'tldr';

export interface Profile {
  id: ProfileId;
  icon: string;
  prompt: string;
  summarizerType: 'key-points' | 'tldr';
}

export const PROFILES: Profile[] = [
  {
    id: 'actions',
    icon: '✅',
    summarizerType: 'key-points',
    prompt:
      'Extract every action item, task, commitment and follow-up from the transcript. ' +
      'Output a markdown checklist with one item per line, in the form "- [ ] Task (Owner, due date)". ' +
      'Only include the owner and due date when they are mentioned. Group items under short "## " headings if there are clearly separate topics. ' +
      'If there are no action items, say so in one sentence. Do not add anything that is not in the transcript.',
  },
  {
    id: 'executive',
    icon: '📊',
    summarizerType: 'key-points',
    prompt:
      'Write an executive summary of the transcript for a busy senior manager. Start with a one-sentence bottom line in bold. ' +
      'Then add these sections as "## " headings with short bullet points: "Key decisions", "Risks & open issues", "Next steps". ' +
      'Skip a section if the transcript has nothing for it. Keep it under 200 words, factual and neutral.',
  },
  {
    id: 'client',
    icon: '🤝',
    summarizerType: 'key-points',
    prompt:
      'Write a short, professional follow-up message to a client based on the transcript, in a warm and clear tone. ' +
      'Include: a one-line opening that thanks them for their time, a brief summary of what was discussed, the agreed next steps with who does what, ' +
      'and an invitation to reply with questions. Leave out internal remarks, side conversations, jokes and anything that sounds internal or confidential. ' +
      'Do not invent names, prices or dates. Use [Client name] and [Your name] as placeholders.',
  },
  {
    id: 'minutes',
    icon: '📝',
    summarizerType: 'key-points',
    prompt:
      'Write formal meeting minutes from the transcript with these "## " sections: "Topics discussed", "Decisions", ' +
      '"Action items" (with owner and deadline when mentioned) and "Open questions". Use concise bullet points. ' +
      'Be factual and do not invent participants or details. Skip a section if there is nothing for it.',
  },
  {
    id: 'keypoints',
    icon: '🔑',
    summarizerType: 'key-points',
    prompt: 'Summarize the transcript as 5-10 concise bullet points covering the main ideas, facts and conclusions.',
  },
  {
    id: 'study',
    icon: '🎓',
    summarizerType: 'key-points',
    prompt:
      'Turn the transcript into study notes with these "## " sections: "Main concepts" (bullets with one-line explanations), ' +
      '"Key terms" (bullets in the form "Term: definition") and "Review questions" (3-5 questions that test understanding).',
  },
  {
    id: 'tldr',
    icon: '⚡',
    summarizerType: 'tldr',
    prompt: 'Summarize the transcript in two or three plain sentences.',
  },
];

export function profileById(id: ProfileId) {
  return PROFILES.find((p) => p.id === id)!;
}

export const NOTES_PROMPT =
  'You take notes from one part of a longer transcript. Write concise bullet points with all key information, decisions, ' +
  'tasks (with owners and dates when mentioned) and open questions. Copy names, days and numbers exactly. Output only the bullet points, ' +
  'in the same language as the transcript.';

export function rules(lang: string | null) {
  const l = lang ? `Write the whole answer in ${lang}.` : 'Write the whole answer in the same language as the transcript.';
  return 'Rules: use only facts stated in the transcript; copy names, days, times and numbers exactly as they appear; never invent anything. ' +
    `${l} Output only the requested content as markdown, with no introduction and no closing notes.`;
}

/** Küçük modeller talimatı daha iyi izlesin diye görev hem sistem mesajında hem kullanıcı mesajının sonunda verilir. */
export function buildPrompt(profile: Profile, lang: string | null) {
  const task = `${profile.prompt} ${rules(lang)}`;
  return {
    system: `You turn transcripts of spoken audio into useful documents. ${task}`,
    user: (transcript: string, notes = false) => `Transcript${notes ? ' notes' : ''}:\n"""\n${transcript}\n"""\n\nTask: ${task}`,
  };
}

export function splitText(text: string, maxChars: number) {
  const sentences = text.match(/[^.!?。！？]+[.!?。！？]*\s*/g) ?? [text];
  const parts: string[] = [];
  let cur = '';
  for (const s of sentences) {
    if (cur && cur.length + s.length > maxChars) { parts.push(cur); cur = ''; }
    cur += s;
  }
  if (cur.trim()) parts.push(cur);
  return parts;
}

