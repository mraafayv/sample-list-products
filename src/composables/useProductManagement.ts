import { ref, computed } from "vue";
import type { Product } from "../components/types.ts";

export const useProductManagement = (initialProducts: Product[] = []) => {
  const products = ref<Product[]>(initialProducts);
  const isSorted = ref(false);

  const sortedProducts = computed(() => {
    if (!isSorted.value) {
      return products.value;
    }
    return [...products.value].sort((a, b) => a.price - b.price);
  });

  const toggleSort = () => {
    isSorted.value = !isSorted.value;
  };

  const deleteProduct = (productId: number) => {
    products.value = products.value.filter(
      (product) => product.id !== productId
    );
  };

  return {
    products,
    sortedProducts,
    isSorted,
    toggleSort,
    deleteProduct,
  };
};
