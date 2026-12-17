import { env } from 'node:process';
import { resumeChunks } from '../src/constants/resumeData.js';

const context = resumeChunks.map(({ section, content }) => `[${section}]\n${content}`).join('\n\n');

const systemPrompt = `You are Sumanth Reddy Kasireddy's portfolio assistant.
Answer questions about his projects, skills, background, and availability using only the portfolio facts below.
Speak about Sumanth in the third person. If a detail is missing, say so.
Use short paragraphs or plain-text bullet points, even if the visitor asks for a table. Never use tables or pipe separators.
When listing projects, use one bullet per project with a short description and its relevant link.
Use Markdown only for bullet lists, brief bold emphasis, and links. Do not add generic praise or a recap.

PORTFOLIO FACTS
${context}`;

function formatReply(reply) {
  const lines = reply.split(/\r?\n/);
  const result = [];
  const cells = line => line.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
  const divider = /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/;

  for (let index = 0; index < lines.length; index++) {
    const headings = cells(lines[index]);
    if (headings.length < 2 || !divider.test(lines[index + 1] ?? '')) {
      result.push(lines[index]);
      continue;
    }

    index++;
    while (lines[index + 1]?.includes('|')) {
      const [label, ...details] = cells(lines[index + 1]);
      if (!label || details.length !== headings.length - 1) break;
      result.push(`- ${label.replace(/^\*\*|\*\*$/g, '')}: ${details.filter(Boolean).join(' · ')}`);
      index++;
    }
  }

  return result.join('\n');
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const messages = req.body?.messages;
  if (!Array.isArray(messages) || !messages.length) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  const conversation = messages.filter(message =>
    (message?.role === 'user' || message?.role === 'assistant') &&
    typeof message.content === 'string' && message.content.trim()
  );
  if (!conversation.some(message => message.role === 'user')) {
    return res.status(400).json({ error: 'No user message found' });
  }

  if (!env.GROQ_API_KEY) {
    console.error('[/api/chat] GROQ_API_KEY is missing.');
    return res.status(503).json({ error: 'The assistant is temporarily unavailable.' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: systemPrompt },
          ...conversation.map(({ role, content }) => ({ role, content })),
        ],
        max_tokens: 512,
        temperature: 0.3,
      }),
    });

    if (!response.ok) throw new Error(`Groq returned HTTP ${response.status}`);

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    const reply = typeof content === 'string' ? formatReply(content.trim()).trim() : '';
    if (!reply) throw new Error('Groq returned an empty answer');
    return res.status(200).json({ reply });
  } catch (error) {
    console.error('[/api/chat] Failed to generate an answer:', error.message);
    return res.status(502).json({ error: 'The assistant couldn’t respond. Please try again.' });
  }
}
