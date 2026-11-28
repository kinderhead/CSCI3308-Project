<script lang="ts">
    import List from "#lib/List.svelte";
    import LoadingButton from "#lib/LoadingButton.svelte";
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import type { ActionData } from "./$types";
    import { createList, getLists } from "./lists.remote";

    let { form }: { form: ActionData } = $props();

    let lists = getLists();
    let currentList = $state<string | undefined>(page.url.searchParams.get("id") ?? undefined);

    $effect(() => {
        goto(currentList ? `/home?${new URLSearchParams({ id: currentList })}` : "/home", { replace: true, shallow: true });
    });
</script>

<!-- Page Layout -->
<div class="page-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
        <div class="sidebar-item">
            <LoadingButton
                type="button"
                class="new-list-btn"
                onclick={async () => {
                    await createList();
                }}>New List</LoadingButton
            >
        </div>

        <div class="sidebar-item flex flex-col items-start">
            <p>My Lists:</p>
            {#each await lists as l (l.list_id)}
                <button
                    class="w-full text-left p-1 hover:bg-gray-400 transition-colors"
                    onclick={() => {
                        currentList = l.list_id.toString();
                    }}
                >
                    {l.name}
                </button>
            {/each}
        </div>

        <form action="/logout" method="POST">
            <button type="submit" class="logout"> Logout </button>
        </form>
    </aside>

    <!-- Main Content -->
    <div class="main-area">
        <main class="content">
            {#if currentList}
                <List id={currentList} ondelete={() => {
                    currentList = undefined;
                }} />
            {:else}
                <h2>Welcome to GrocerWees!</h2>
            {/if}
        </main>
    </div>
</div>
