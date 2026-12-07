<script setup>
import { finalPrice, money } from '../services/api';

defineProps({ product: { type: Object, required: true } });
defineEmits(['add']);
</script>

<template>
  <div class="card h-100">
    <img :src="product.imageUrl" :alt="product.name" class="card-img-top" style="height: 220px; object-fit: cover" />
    <div class="card-body d-flex flex-column">
      <small class="text-secondary">{{ product.category }}</small>
      <RouterLink :to="`/producto/${product.id}`" class="fw-bold text-body">{{ product.name }}</RouterLink>
      <p class="my-2">
        {{ money(finalPrice(product)) }}
        <span v-if="product.discount > 0" class="badge text-bg-danger">-{{ product.discount }}%</span>
      </p>
      <button class="btn btn-dark btn-sm mt-auto" :disabled="product.stock <= 0" @click="$emit('add', product)">
        {{ product.stock > 0 ? 'Agregar' : 'Agotado' }}
      </button>
    </div>
  </div>
</template>
