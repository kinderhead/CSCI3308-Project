<script lang="ts">
    import { enhance } from "$app/forms";
    import type { ActionData } from "./$types";

    let { form }: { form: ActionData } = $props();
    let loading = $state(false);
</script>

<svelte:head>
    <title>GrocerWees | Login</title>
</svelte:head>

<div class="login-page">

    <div class="login-card">

        <!-- Login Heading -->
        <div class="login-heading">
            <h1>Welcome back!</h1>
            <p>Ready to start shopping?</p>
        </div>

        <!-- Error Message -->
        {#if form?.error}
            <div class="alert alert-danger" role="alert">
                {form.error}
            </div>
        {/if}

        <!-- Login Form -->
        <form
            action="/login"
            method="POST"
            use:enhance={() => {
                loading = true;

                return async ({ update }) => {
                    try {
                        await update();
                    } finally {
                        loading = false;
                    }
                };
            }}
        >

            <!-- Email -->
            <div class="mb-3">
                <label for="email" class="form-label">
                    Email
                </label>

                <input
                    type="email"
                    class="form-control"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    autocomplete="email"
                    value={form?.email ?? ""}
                    required
                />
            </div>

            <!-- Password -->
            <div class="mb-3">
                <label for="password" class="form-label">
                    Password
                </label>

                <input
                    type="password"
                    class="form-control"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    autocomplete="current-password"
                    required
                />
            </div>

            <!-- Login Button -->
            <button
                type="submit"
                class="btn btn-primary w-100"
                disabled={loading}
                aria-busy={loading}
            >
                {#if loading}
                    <span
                        class="spinner-border spinner-border-sm me-2"
                        aria-hidden="true"
                    ></span>
                    Logging in...
                {:else}
                    Log In
                {/if}
            </button>

        </form>

        <!-- Registration Link -->
        <p class="login-register">
            Don't have an account?
            <a href="/register">Register here</a>
        </p>

    </div>

</div>