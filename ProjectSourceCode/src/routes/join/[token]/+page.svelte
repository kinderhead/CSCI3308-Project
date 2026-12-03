
<script lang="ts">
    import { enhance } from "$app/forms";
    import type { PageProps } from "./$types";

    let { data }: PageProps = $props();
</script>

<div class="container mt-5">

    <div
        class="card mx-auto"
        style="max-width: 500px;"
    >
        <div class="card-body text-center">

            <h2>Shopping List Invitation</h2>

            <p class="mt-3">
                You've been invited to join
                <strong>{data.listName}</strong>.
            </p>

            {#if data.alreadyMember}

                <p>
                    You are already a member
                    of this list.
                </p>

                <a
                    href={`/home?id=${data.listId}`}
                    class="btn btn-primary"
                >
                    Open List
                </a>

            {:else if data.loggedIn}

                <form method="POST" use:enhance>
                    <button
                        type="submit"
                        class="btn btn-success"
                    >
                        Join List
                    </button>
                </form>

            {:else}

                <p>
                    Please log in to accept
                    this invitation.
                </p>

                <a
                    href={data.loginUrl}
                    class="btn btn-primary"
                >
                    Log In
                </a>

                <p class="mt-3">
                    Don't have an account?
                    <a href="/register">
                        Register here
                    </a>
                </p>

            {/if}

        </div>
    </div>

</div>
