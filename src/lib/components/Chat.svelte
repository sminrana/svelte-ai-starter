<script lang="ts">
  import type { AIMessage } from '$lib/server/ai';
  let input = '';
  let loading = false;
  let messages: AIMessage[] = [
    { role: 'system', content: 'You are a helpful assistant.' }
  ];

  async function send() {
    if (!input.trim()) return;
    messages = [...messages, { role: 'user', content: input }];
    const payload = { messages };
    loading = true;
    const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const json = await res.json();
    messages = [...messages, { role: 'assistant', content: json.text }];
    input = ''; loading = false;
  }
</script>

<div class="space-y-4">
  <div class="space-y-2 max-h-96 overflow-y-auto p-3 bg-white rounded border">
    {#each messages as m, i}
      <div class="text-sm"><span class="font-semibold capitalize">{m.role}:</span> {m.content}</div>
    {/each}
    {#if loading}<div class="text-sm text-gray-500">Thinking...</div>{/if}
  </div>
  <div class="flex gap-2">
    <input class="flex-1 rounded border px-3 py-2" bind:value={input} placeholder="Message" on:keydown={(e) => e.key==='Enter' && send()} />
    <button class="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50" on:click={send} disabled={loading || !input.trim()}>Send</button>
  </div>
</div>
