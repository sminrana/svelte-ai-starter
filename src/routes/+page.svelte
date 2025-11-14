<script lang="ts">
  import TextGenerate from '$lib/components/TextGenerate.svelte';
  import Chat from '$lib/components/Chat.svelte';

  let activeTab: 'text' | 'chat' = 'text';
</script>

<div class="container mx-auto p-6 space-y-8">
  <h1 class="text-3xl font-bold">Svelte AI Starter</h1>
  <div class="flex gap-4">
    <button class="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50" on:click={() => (activeTab = 'text')} disabled={activeTab==='text'}>Text Generation</button>
    <button class="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50" on:click={() => (activeTab = 'chat')} disabled={activeTab==='chat'}>Chat</button>
  </div>
  {#if activeTab === 'text'}
    <TextGenerate />
  {:else}
    <Chat />
  {/if}
</div>
