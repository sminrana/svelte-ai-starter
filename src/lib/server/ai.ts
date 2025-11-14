export interface AIMessage { role: 'user' | 'assistant' | 'system'; content: string }
interface AIArgs { prompt?: string; messages?: AIMessage[] }

// Minimal AI call wrapper (OpenAI style). Replace with any provider.
export async function callAI({ prompt, messages }: AIArgs): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return '[Missing OPENAI_API_KEY]';
  }
  const body: any = {
    model: 'gpt-3.5-turbo',
    messages: messages && messages.length ? messages : [{ role: 'user', content: prompt || '' }],
    temperature: 0.7
  };
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      return `Error: ${res.status}`;
    }
    const json = await res.json();
    return json.choices?.[0]?.message?.content?.trim() || '';
  } catch (e: any) {
    return `Request failed: ${e.message}`;
  }
}
