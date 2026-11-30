
<script lang="ts">
    let { memberCount }: { memberCount: number } = $props();

    let shared = $derived(memberCount > 1);

    let label = $derived(
        shared
            ? `Shared list with ${memberCount} members`
            : "Personal list"
    );
</script>

<span role="img" aria-label={label} title={label}>
    {#if shared}
        <!-- Multiple people icon -->
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    {:else}
        <!-- Single person icon -->
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <circle cx="12" cy="8" r="5" />
            <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
    {/if}
</span>

<style>
    span {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        vertical-align: middle;
    }
</style>
