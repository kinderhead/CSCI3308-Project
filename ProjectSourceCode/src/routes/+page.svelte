<script lang="ts">
    import logo from '#lib/assets/GrocerWeesHiResTextOnly.png';
    import fellas from '#lib/assets/favicon.svg';
</script>

<svelte:head>
    <title>GrocerWees | Welcome</title>
</svelte:head>

<main class="landing-page">

    <div class="landing-content">

        <!-- Small Icon -->
        <img
            src={fellas}
            alt=""
            class="landing-icon"
        />

        <!-- Main Logo -->
        <img
            src={logo}
            alt="GrocerWees"
            class="landing-logo"
        />

        <!-- Motto -->
        <p class="landing-motto">
            Lets Shop Together!.
        </p>

        <!-- Login and Register Buttons -->
        <div class="landing-buttons">

            <a href="/login" class="btn btn-light btn-lg">
                Log In
            </a>

            <a href="/register" class="btn btn-outline-light btn-lg">
                Register
            </a>

        </div>

    </div>

</main>