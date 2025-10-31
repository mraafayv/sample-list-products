import { describe, it, expect } from 'vitest'
import { filterProducts } from '../../src/components/utils/filter-products'

describe('filter-products', () => {
	it('returns only products below 100', () => {
		const products: any = [
			{ id: 1, title: 'Product 1', price: 50 },
			{ id: 2, title: 'Product 2', price: 150 },
			{ id: 3, title: 'Product 3', price: 75 },
		]
		const filtered = filterProducts(products, 100)
		expect(filtered).toHaveLength(2)
		expect(filtered).toEqual([
			{ id: 1, title: 'Product 1', price: 50 },
			{ id: 3, title: 'Product 3', price: 75 },
		])
	})
})
