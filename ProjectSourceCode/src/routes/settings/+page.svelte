<script lang="ts">
    import type { PageProps } from './$types';
    import type { ActionData } from "./$types";

    let { data, form }: PageProps = $props();
</script>



<div class="container-fluid bg-light min-vh-100 px-3 px-md-5 px-lg-6">
    <div class="container bg-light min-vh-100 text-center py-4">
        <h1>Settings</h1>
        {#if form?.error}
        <div class="alert alert-danger" role="alert">{form.error}</div>
        {/if}
        <form action="/settings" method="POST">
            <div class="row mt-3 justify-content-center align-items-center">
                <div class="col-12 col-md-3">
                    <label for="name">Name:</label>
                </div>
                <div class="col-12 col-md-4">
                    <input type="text" id="name" name="name" class="form-control">
                </div>
            </div>
            <!-- <div class="row mt-3 justify-content-center align-items-center">
                <div class="col-12 col-md-3">
                    <label for="email">Email:</label>
                </div>
                <div class="col-12 col-md-4">
                    <input type="email" id="email" name="email" class="form-control">
                </div>
            </div> -->
            <div class="row mt-5 justify-content-center align-items-center">
                <div class="col-12 col-md-3">
                    <label for="password">Password:</label>
                </div>
                <div class="col-12 col-md-4">
                    <input type="password" id="password" name="password" class="form-control">
                </div>
            </div>

            <div class="row mt-3 justify-content-center align-items-center">
                <div class="col-12 col-md-3">
                    <label for="confirmPass">Confirm Password:</label>
                </div>
                <div class="col-12 col-md-4">
                    <input type="password" id="confirmPass" name="confirmPass" class="form-control">
                </div>
            </div>

            <button type="submit" class="btn btn-primary mt-4">
                Update Settings
            </button>

        </form>
    </div>
</div>
