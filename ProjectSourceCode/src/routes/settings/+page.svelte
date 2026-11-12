<script lang="ts">
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();
</script>

<div class="container mt-5">
    <h1>Settings</h1>
    <form action="/setInfo" method="POST">
    <div class="row mt-3">
        <div class="col">
            <label for="name">Name:</label>
        </div>
        <div class="col">
            <input type="text" id="name" name="name" class="form-control">
        </div>
    </div>
    <div class="row mt-3">
        <div class="col">
            <label for="email">Email:</label>
        </div>
        <div class="col">
            <input type="text" id="email" name="email" class="form-control">
        </div>
    </div>
    <div class="row mt-5">
        <div class="col">
            <label for="password">Password:</label>
        </div>
        <div class="col">
            <input type="password" id="password" name="password" class="form-control">
        </div>
    </div>
    <div class="row mt-3">
        <div class="col">
            <label for="confirmPass">Confirm Password:</label>
        </div>
        <div class="col">
            <input type="password" id="confirmPass" name="confirmPass" class="form-control">
        </div>
    </div>
    <button type="submit" class="btn btn-primary position-fixed bottom-0 end-0 m-5">
    Update Settings
    </button>
    </form>
</div>