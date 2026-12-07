// Composable: el equivalente en Vue a un custom hook con contexto
import { computed, ref, watch } from 'vue';
import { finalPrice } from '../services/api';

function load() {
  try {
    return JSON.parse(localStorage.getItem('stylehub-vue-cart')) ?? [];
  } catch {
    return [];
  }
}

// Estado fuera de la función: se comparte entre todos los componentes
const items = ref(load());
watch(items, (value) => localStorage.setItem('stylehub-vue-cart', JSON.stringify(value)), { deep: true });

export function useCart() {
  const count = computed(() => items.value.reduce((s, i) => s + i.quantity, 0));
  const total = computed(() => items.value.reduce((s, i) => s + i.price * i.quantity, 0));

  function add(product) {
    const found = items.value.find((i) => i.id === product.id);
    if ((found?.quantity ?? 0) >= product.stock) return;
    if (found) found.quantity++;
    else items.value.push({ id: product.id, name: product.name, price: finalPrice(product), quantity: 1 });
  }

  function remove(id) {
    items.value = items.value.filter((i) => i.id !== id);
  }

  return { items, count, total, add, remove };
}
