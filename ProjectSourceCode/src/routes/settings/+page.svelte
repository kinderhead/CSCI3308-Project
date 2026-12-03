<script lang="ts">
    import type { PageProps } from './$types';

    let { data, form }: PageProps = $props();
</script>

<div class="settings-page">

    <div class="settings-card">

        <!-- Page Heading -->
        <div class="settings-heading">

            <div class="settings-icon">
                <enhanced:img
                    src="#lib/assets/favicon.svg"
                    alt="GrocerWees Icon"
                    class="settings-logo"
                />
            </div>

            <h1>Account Settings</h1>

            <p>Manage your personal information.</p>

        </div>

        <!-- Error Message -->
        {#if form?.error}
            <div class="alert alert-danger" role="alert">
                {form.error}
            </div>
        {/if}

        <form action="/settings" method="POST">

            <!-- Personal Information -->
            <div class="settings-section">

                <h2>Personal Information</h2>

                <div class="settings-field">

                    <label for="name">
                        Display Name
                    </label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        class="form-control"
                        placeholder={data.user?.name ?? "Enter your name"}
                        autocomplete="name"
                    />

                    <small>
                        Leave blank to keep your current name.
                    </small>

                </div>

            </div>

            <!-- Password Settings -->
            <div class="settings-section">

                <h2>Change Password</h2>

                <div class="settings-field">

                    <label for="password">
                        New Password
                    </label>

                    <input
                        type="password"
                        id="password"
                        name="password"
                        class="form-control"
                        placeholder="Enter new password"
                        autocomplete="new-password"
                        minlength="8"
                    />

                </div>

                <div class="settings-field">

                    <label for="confirmPass">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        id="confirmPass"
                        name="confirmPass"
                        class="form-control"
                        placeholder="Confirm new password"
                        autocomplete="new-password"
                    />

                    <small>
                        Leave both fields blank to keep your
                        current password.
                    </small>

                </div>

            </div>

            <!-- Save Button -->
            <button type="submit" class="settings-save-btn">
                Save Changes
            </button>

        </form>

        <a href="/home" class="settings-back">
            Back to My Lists
        </a>

    </div>

</div>