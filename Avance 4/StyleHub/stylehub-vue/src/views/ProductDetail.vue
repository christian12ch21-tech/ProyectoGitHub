<script setup>
import { onMounted, ref } from 'vue';
import { useCart } from '../composables/useCart';
import { finalPrice, getProduct, money } from '../services/api';

const props = defineProps({ id: { type: String, required: true } });
const product = ref(null);
const error = ref('');
const { add } = useCart();

onMounted(async () => {
  try {
    product.value = await getProduct(props.id);
  } catch {
    error.value = 'No se pudo cargar el producto.';
  }
});
</script>

<template>
  <div v-if="error" class="alert alert-danger">{{ error }}</div>
  <div v-else-if="product" class="row g-4">
    <div class="col-md-5"><img :src="product.imageUrl" :alt="product.name" class="img-fluid rounded" /></div>
    <div class="col-md-7">
      <h1>{{ product.name }}</h1>
      <p class="fs-4">{{ money(finalPrice(product)) }}</p>
      <p>Categoría: {{ product.category }} · Stock: {{ product.stock }}</p>
      <button class="btn btn-dark" :disabled="product.stock <= 0" @click="add(product)">Agregar al carrito</button>
    </div>
  </div>
  <p v-else>Cargando...</p>
</template>
