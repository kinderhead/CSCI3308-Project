<script lang="ts">
</script>

<div class="spinner" aria-label="Loading">
    <span class="dot"></span>
    <span class="dot"></span>
    <span class="dot"></span>
</div>

<style>
    .spinner {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.4em;
        height: 1.5em;
    }

    .dot {
        width: 0.5em;
        height: 0.5em;
        background: currentColor;
        border-radius: 50%;
        opacity: 0.5;
        animation: bounce 1.2s infinite;
    }

    .dot:nth-child(2) {
        animation-delay: 0.2s;
    }

    .dot:nth-child(3) {
        animation-delay: 0.4s;
    }

    @keyframes bounce {
        0%,
        80%,
        100% {
            /* transform: translateY(0); */
            opacity: 0.5;
        }
        40% {
            /* transform: translateY(-0.5em); */
            opacity: 1;
        }
    }
</style>
