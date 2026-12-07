<script setup>
import { computed, onMounted, ref } from 'vue';
import ProductCard from '../components/ProductCard.vue';
import { useCart } from '../composables/useCart';
import { getProducts } from '../services/api';

const products = ref([]);
const search = ref('');
const category = ref('Todas');
const error = ref('');
const loading = ref(true);
const { add } = useCart();

onMounted(async () => {
  try {
    products.value = await getProducts();
  } catch {
    error.value = 'No se pudo conectar con la API Express (puerto 3001).';
  } finally {
    loading.value = false;
  }
});

const categories = computed(() => ['Todas', ...new Set(products.value.map((p) => p.category))]);

// computed se recalcula solo cuando cambian sus dependencias
const filtered = computed(() =>
  products.value.filter(
    (p) =>
      (category.value === 'Todas' || p.category === category.value) &&
      p.name.toLowerCase().includes(search.value.trim().toLowerCase()),
  ),
);
</script>

<template>
  <div class="row g-2 mb-3">
    <div class="col-8"><input v-model="search" class="form-control" placeholder="Buscar producto..." /></div>
    <div class="col-4">
      <select v-model="category" class="form-select">
        <option v-for="c in categories" :key="c">{{ c }}</option>
      </select>
    </div>
  </div>

  <p v-if="loading">Cargando...</p>
  <div v-else-if="error" class="alert alert-danger">{{ error }}</div>
  <p v-else-if="filtered.length === 0">No hay productos con ese filtro.</p>
  <div v-else class="row row-cols-2 row-cols-md-4 g-3">
    <div v-for="p in filtered" :key="p.id" class="col">
      <ProductCard :product="p" @add="add" />
    </div>
  </div>
</template>
