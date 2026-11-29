<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLButtonAttributes } from "svelte/elements";
    import Spinner from "./Spinner.svelte";

    interface Props extends HTMLButtonAttributes {
        children: Snippet;
        submitting?: boolean;
    }

    let { children, onclick, ...rest }: Props = $props();
    let submitting = $state(false);
</script>

<button
    {...rest}
    disabled={submitting}
    onclick={async (e) => {
        if (onclick) {
            submitting = true;

            try {
                await onclick(e);
            } finally {
                submitting = false;
            }
        }
    }}
>
    <span class:preserve={submitting}>
        {@render children()}
    </span>

    {#if submitting}
        <span class="spinner-overlay">
            <Spinner />
        </span>
    {/if}
</button>

<style>
    button {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }

    .preserve {
        visibility: hidden;
    }

    .spinner-overlay {
        position: absolute;
        inset: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }
</style>
