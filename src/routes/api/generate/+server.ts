import { json } from '@sveltejs/kit';
import { callAI } from '$lib/server/ai';

export async function POST({ request }) {
  const data = await request.json();
  const { prompt, messages } = data;
  if ((!prompt || typeof prompt !== 'string') && !Array.isArray(messages)) {
    return json({ error: 'Provide prompt or messages' }, { status: 400 });
  }
  const text = await callAI({ prompt, messages });
  return json({ text });
}
