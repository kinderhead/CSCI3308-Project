<script lang="ts">
    import List from "#lib/List.svelte";
    import LoadingButton from "#lib/LoadingButton.svelte";
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import { createList, getLists } from "./lists.remote";
    import fellas from '#lib/assets/favicon.svg';
    import ListMemberIcon from "#lib/ListMemberIcon.svelte";

    let lists = getLists();

    let currentList = $derived(
        page.url.searchParams.get("id") ?? undefined
    );
</script>

<svelte:head>
    <title>GrocerWees | Home</title>
</svelte:head>

<!-- Page Layout -->
<div class="page-layout">

    <!-- Desktop Sidebar -->
    <aside class="sidebar">

        <h2 class="home-sidebar-title">
            My Lists
        </h2>

        <!-- Create New List -->
        <LoadingButton
            type="button"
            class="new-list-btn"
            onclick={async () => {
                await createList();
            }}
        >
            + New List
        </LoadingButton>

        <div class="home-list-divider"></div>

        <!-- Existing Grocery Lists -->
        <div class="home-list-container">

            {#each await lists as l (l.list_id)}

                <a
                    href={`/home?id=${l.list_id}`}
                    class="desktop-list-item"
                    class:active={currentList === l.list_id.toString()}
                    aria-current={currentList === l.list_id.toString()
                        ? "page"
                        : undefined}
                >
                    <span class="inline-flex items-center gap-2">
                        <ListMemberIcon memberCount={l.member_count} />
                        <span>{l.name}</span>
                    </span>
                </a>

            {:else}

                <p class="home-empty-message">
                    No grocery lists yet.
                </p>

            {/each}

        </div>

    </aside>

    <!-- Main Content Area -->
    <div class="main-area">

        <main class="content">

            <!-- Selected Grocery List -->
            {#if currentList}

                {#key currentList}

                    <List
                        id={currentList}
                        ondelete={() => {
                            void goto("/home", {
                                replaceState: true
                            });
                        }}
                    />

                {/key}

            {:else}

                <!-- Welcome Screen -->
                <div class="home-welcome">

                    <!-- GrocerWees Logo -->
                        <img
                            src={fellas}
                            alt="GrocerWees Logo"
                            class="home-welcome-logo"
                        />
                    <!-- Welcome Heading -->
                    <h1>
                        Welcome to GrocerWees!
                    </h1>

                    <!-- Motto -->
                    <p class="home-motto">
                        Lets Shop Together!
                    </p>

                    <!-- Instructions -->
                    <p class="home-description">
                        Select an existing list or create a new
                        one to get started.
                    </p>

                    <!-- Create List Button -->
                    <LoadingButton
                        type="button"
                        class="new-list-btn"
                        onclick={async () => {
                            await createList();
                        }}
                    >
                        + Create a New List
                    </LoadingButton>

                </div>

            {/if}

        </main>

    </div>

</div>