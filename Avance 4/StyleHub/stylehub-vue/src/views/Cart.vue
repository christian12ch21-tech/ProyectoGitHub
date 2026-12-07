<script setup>
import { useCart } from '../composables/useCart';
import { money } from '../services/api';

const { items, total, remove } = useCart();
</script>

<template>
  <h1>Carrito</h1>
  <p v-if="items.length === 0">Tu carrito está vacío.</p>
  <template v-else>
    <ul class="list-group mb-3">
      <li v-for="i in items" :key="i.id" class="list-group-item d-flex justify-content-between">
        <span>{{ i.name }} × {{ i.quantity }}</span>
        <span>
          {{ money(i.price * i.quantity) }}
          <button class="btn btn-sm btn-outline-danger ms-2" @click="remove(i.id)">Quitar</button>
        </span>
      </li>
    </ul>
    <p class="fs-4">Total: {{ money(total) }}</p>
  </template>
</template>
