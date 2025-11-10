import type { Product } from '../components/types.ts'
import { filterProducts } from './filter-products.ts'

export const downloadProductList = async (): Promise<Product[]> => {
	try {
		const result = await (await fetch('https://dummyjson.com/products?limit=100')).json()
		return filterProducts(result.products, 100)
	} catch (error) {
		console.error(error)
	}
	return []
}
