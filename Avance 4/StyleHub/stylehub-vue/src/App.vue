<script setup>
import { useCart } from './composables/useCart';

const { count } = useCart();
</script>

<template>
  <nav class="navbar navbar-dark bg-dark">
    <div class="container">
      <RouterLink class="navbar-brand" to="/">✦ StyleHub · Vue</RouterLink>
      <RouterLink class="btn btn-light btn-sm" to="/carrito">🛒 Carrito ({{ count }})</RouterLink>
    </div>
  </nav>
  <main class="container py-4">
    <RouterView />
  </main>
</template>
