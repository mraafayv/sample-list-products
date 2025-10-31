<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { downloadProductList } from './utils/download-product-list.ts'
import { Product } from './types.ts'

const data = ref<Product[]>([])
const isSorted = ref(false)

const getCategoryColorVariable = (category: string): string => {
	const cssVariableName = `--color-category-${category}`
	return `var(${cssVariableName}, var(--color-category-default))`
}

const sortedData = computed(() => {
	if (!isSorted.value) {
		return data.value
	}
	return [...data.value].sort((a, b) => a.price - b.price)
})

const toggleSort = () => {
	isSorted.value = !isSorted.value
}

onMounted(async () => {
	data.value = await downloadProductList()
})
</script>

<template>
  <div class="container">
    <div class="header">
      <button
        :class="['sort-button', { 'sort-button--active': isSorted }]"
        @click="toggleSort"
      >
        {{ isSorted ? 'Price: Low to High' : 'Sort by Price' }}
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
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in sortedData" :key="product.id" :style="{ backgroundColor: getCategoryColorVariable(product.category) }">
          <td class="thumbnail-cell">
            <img :src="product.thumbnail" :alt="product.title" class="product-thumbnail" />
          </td>
          <td>{{ product.id }}</td>
          <td>{{ product.title }}</td>
          <td>{{ product.category }}</td>
          <td>{{ product.rating }}</td>
          <td>${{ product.price.toFixed(2) }}</td>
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
</style>
