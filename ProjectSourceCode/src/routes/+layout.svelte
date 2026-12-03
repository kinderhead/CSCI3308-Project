<script lang="ts">
    import 'bootstrap/dist/css/bootstrap.min.css';
    import './layout.css';
    import favicon from '#lib/assets/favicon.svg';
    import { page } from '$app/state';
    import { afterNavigate } from '$app/navigation';
    import LoadingButton from "#lib/LoadingButton.svelte";
    import { createList, getLists } from "./home/lists.remote";
    import ListMemberIcon from "#lib/ListMemberIcon.svelte";

    let { children, data } = $props();
    let menuOpen = $state(false);

    // Close the hamburger menu after navigation
    afterNavigate(() => {
        menuOpen = false;
    });

    let lists = $derived(
    page.url.pathname === "/home" && menuOpen
        ? getLists()
        : undefined
    );
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<!-- Navigation Options -->
<!-- Navigation Options -->
{#snippet navigationLinks()}

    {#if page.url.pathname === '/login'}

        <a class="nav-link" href="/">
            Welcome
        </a>

        <a class="nav-link" href="/register">
            Register
        </a>

    {:else if page.url.pathname === '/register'}

        <a class="nav-link" href="/">
            Welcome
        </a>

        <a class="nav-link" href="/login">
            Log In
        </a>

    {:else}

        <!-- Display Username -->
        {#if data.user}
            <span class="nav-username">
                Hi, {data.user.name}!
            </span>
        {/if}

        {#if page.url.pathname !== '/home'}
            <a class="nav-link" href="/home">
                Home
            </a>
        {/if}

        {#if page.url.pathname !== '/settings'}
            <a class="nav-link" href="/settings">
                Settings
            </a>
        {/if}

        <form action="/logout" method="POST">
            <button
                type="submit"
                class="nav-link account"
            >
                Log Out
            </button>
        </form>

    {/if}

{/snippet}

<!-- Hide Header on Landing Page -->
{#if page.url.pathname !== '/'}

    <header class="header">

        <nav class="grocer-navbar">

            <!-- Hamburger Menu -->
            <button
                class="menu-button"
                type="button"
                onclick={() => menuOpen = !menuOpen}
                aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
            >
                {#if menuOpen}
                    &#10005;
                {:else}
                    &#9776;
                {/if}
            </button>

            <!-- Website Logo -->
            <a class="site-name navbar-brand" href="/" title="Welcome">
                <enhanced:img
                    src="#lib/assets/logo_with_fellas.png"
                    alt="GrocerWees Logo"
                    class="h-10 w-auto"
                />
            </a>

            <!-- Desktop Navigation -->
            <div class="desktop-nav">
                {@render navigationLinks()}
            </div>

        </nav>

        <!-- Mobile Navigation -->
        <div
    class="mobile-nav"
    id="mobile-navigation"
    hidden={!menuOpen}
>
    {@render navigationLinks()}

    <!-- Grocery Lists: Home Page Only -->
    {#if page.url.pathname === "/home" && menuOpen}

        <div class="mobile-grocery-lists">

            <h2 class="mobile-lists-heading">
                My Grocery Lists
            </h2>

            <LoadingButton
                type="button"
                class="mobile-new-list"
                onclick={async () => {
                    await createList();
                }}
            >
                + New List
            </LoadingButton>

            {#if lists}
                {#await lists}

                    <p class="mobile-list-message">
                        Loading lists...
                    </p>

                {:then groceryLists}

                    {#each groceryLists as l (l.list_id)}

                        <a
                            href={`/home?id=${l.list_id}`}
                            class="mobile-list-item"
                            class:active={page.url.searchParams.get("id") === l.list_id.toString()}
                            onclick={() => menuOpen = false}
                        >
                            <span class="inline-flex items-center gap-2">
                                <ListMemberIcon memberCount={l.member_count} />
                                <span>{l.name}</span>
                            </span>
                        </a>

                    {:else}

                        <p class="mobile-list-message">
                            No grocery lists yet.
                        </p>

                    {/each}

                {:catch}

                    <p class="mobile-list-message">
                        Unable to load grocery lists.
                    </p>

                {/await}
            {/if}

        </div>

    {/if}
</div>

</header>

{/if}

<!-- Page Content -->
<div class="h-100 flex flex-col">
    {@render children()}
</div>

<!-- Footer -->
{#if page.url.pathname !== '/'}

    <footer class="footer text-center text-muted w-100 mt-auto fixed-bottom">
        <p class="footer-text">
            &copy; The Grocery Gang 2026
        </p>
    </footer>

{/if}