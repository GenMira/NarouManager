<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
    <div class="header">
        <RouterLink to="/">読書中</RouterLink>
        <RouterLink to="/archived">アーカイブ</RouterLink>
        <RouterLink to="/favorites">お気に入り</RouterLink>
    </div>
</template>

<style scoped>
.header {
    display: flex;
    gap: 36px;
    padding-inline: 40px;
    background: var(--narou-theme);
}

.header a {
    display: flex;
    align-items: center;
    min-height: 50px;
    padding-top: 2px;
    border-bottom: 2px solid transparent;
    color: #ffffff;
    font-size: 15px;
    text-decoration: none;
    white-space: nowrap;
}

.header a:hover {
    opacity: 0.85;
}

.header a:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: -4px;
}

.header .router-link-exact-active {
    border-bottom-color: currentColor;
    font-weight: 700;
}

@media (max-width: 599px) {
    .header {
        gap: clamp(16px, 6vw, 32px);
        padding-inline: 16px;
    }
}
</style>
