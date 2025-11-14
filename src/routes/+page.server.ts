import type { Actions } from './$types';
import { callAI } from '$lib/server/ai';

export const actions: Actions = {
  generate: async ({ request }) => {
    const form = await request.formData();
    const prompt = String(form.get('prompt') || '');
    if (!prompt) {
      return { status: 400, error: 'Prompt required' };
    }
    const text = await callAI({ prompt });
    return { status: 200, text };
  }
};
