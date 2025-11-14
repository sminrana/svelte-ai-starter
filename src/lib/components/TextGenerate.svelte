<script lang="ts">
  import { enhance } from '$app/forms';
  import { onMount } from 'svelte';
  let prompt = '';
  let result = '';
  let loading = false;
  let error: string | null = null;

  function handleSubmit(ev: Event) {
    // handled by enhance
  }

  onMount(() => {
    enhance(({}) => {
      return async ({ form }) => {
        loading = true; error = null; result = '';
        const fd = new FormData(form as HTMLFormElement);
        const res = await fetch('/', { method: 'POST', body: fd });
        const json = await res.json();
        if (json.error) error = json.error; else result = json.text;
        loading = false;
        return undefined;
      };
    });
  });
</script>

<form method="POST" use:enhance class="space-y-4" on:submit|preventDefault={handleSubmit}>
  <input name="prompt" bind:value={prompt} placeholder="Your prompt" class="w-full rounded border px-3 py-2" />
  <button name="/generate" value="" class="px-4 py-2 rounded bg-green-600 text-white disabled:opacity-50" disabled={loading || !prompt}>Generate</button>
</form>

{#if loading}
  <p class="text-sm text-gray-500">Generating...</p>
{/if}
{#if error}
  <p class="text-sm text-red-600">{error}</p>
{/if}
{#if result}
  <div class="mt-4 p-4 bg-white rounded shadow whitespace-pre-wrap">{result}</div>
{/if}
