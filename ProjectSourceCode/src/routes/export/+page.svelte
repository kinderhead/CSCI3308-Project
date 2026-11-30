<script lang="ts">
    import type { PageProps } from './$types';
    import { fetchKrogerItems } from "#lib/kroger.remote.js"

    let { data }: PageProps = $props();



</script>

<div style="justify-content: center;place-items: center;display:flex;">
    <div class="card shadow-sm p-6 mb-7 bg-white rounded" style="width: 90%; height: 5%; padding: 1rem; border-radius: 3rem;">
    {#if data.noKrogerID.length > 0}
    <p>Choose a Kroger product for “{data.noKrogerID[0]}”.</p>

    {#await fetchKrogerItems(data.noKrogerID[0])}
        <p>Searching Kroger…</p>
    {:then result}
        {#each result.data as item}
            <p>{item.description}</p>
        {:else}
            <p>Kroger returned no matches for “{data.noKrogerID[0]}”.</p>
        {/each}
    {:catch error}
        <p>Search failed: {error.message}</p>
    {/await}
{:else}
    <p>All items already have a Kroger UPC.</p>
{/if}
















    </div>
</div>