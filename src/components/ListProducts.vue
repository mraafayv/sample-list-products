<script setup lang="ts">
import { onMounted } from "vue";
import { downloadProductList } from "../utils/download-product-list.ts";
import { useProductManagement } from "../composables/useProductManagement.ts";
import { useCategoryColors } from "../composables/useCategoryColors.ts";
import VueStarRating from "vue-star-rating";

const { products, sortedProducts, isSorted, toggleSort, deleteProduct } =
  useProductManagement();
const { getCategoryColorVariable } = useCategoryColors();

onMounted(async () => {
  products.value = await downloadProductList();
});
</script>

<template>
  <div class="container">
    <div class="header">
      <button
        :class="['sort-button', { 'sort-button--active': isSorted }]"
        @click="toggleSort"
      >
        {{ isSorted ? "Price: Low to High" : "Sort by Price" }}
      </button>
    </div>

    <table class="products-table">
      <thead>
        <tr>
          <th>Thumbnail</th>
          <th>ID</th>
          <th>Title</th>
          <th>Category</th>
          <th>Average Rating</th>
          <th>Price</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="product in sortedProducts"
          :key="product.id"
          :style="{
            backgroundColor: getCategoryColorVariable(product.category),
          }"
        >
          <td class="thumbnail-cell">
            <img
              :src="product.thumbnail"
              :alt="product.title"
              class="product-thumbnail"
            />
          </td>
          <td>{{ product.id }}</td>
          <td>{{ product.title }}</td>
          <td>{{ product.category }}</td>
          <td>
            <vue-star-rating
              :rating="product.rating"
              :read-only="true"
              :show-rating="true"
              inactive-color="#E0E0E0"
              active-color="#FFD700"
              :star-size="18"
            ></vue-star-rating>
          </td>
          <td>${{ product.price.toFixed(2) }}</td>
          <td class="actions-cell">
            <button
              class="delete-button"
              @click="deleteProduct(product.id)"
              title="Delete product"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="3 6 5 6 21 6"></polyline>
                <path
                  d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                ></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
              </svg>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  overflow-x: auto;
}

.header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
}

.sort-button {
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 500;
  border: 2px solid #333;
  background-color: transparent;
  color: #333;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.sort-button:hover {
  background-color: #f0f0f0;
}

.sort-button--active {
  background-color: #151515;
  border-color: #151515;
  color: white;
}

.sort-button--active:hover {
  background-color: #151515;
  border-color: #151515;
}

.products-table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background-color: white;
}

.products-table thead {
  background-color: #f5f5f5;
}

.products-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #ddd;
}

.products-table td {
  padding: 12px;
  border-bottom: 1px solid #eee;
}

.products-table tbody tr:hover {
  background-color: #f9f9f9;
}

.thumbnail-cell {
  text-align: center;
}

.product-thumbnail {
  max-width: 80px;
  max-height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.actions-cell {
  text-align: center;
}

.delete-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  background-color: #ff4444;
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.delete-button:hover {
  background-color: #cc0000;
  transform: scale(1.1);
}

.delete-button:active {
  transform: scale(0.95);
}

</style>
