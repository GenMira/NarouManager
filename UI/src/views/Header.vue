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
    justify-content: center;
    gap: 20px;
    padding: 10px;
    background-color: #f5f5f5;
}
</style>