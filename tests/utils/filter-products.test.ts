import { describe, it, expect } from 'vitest'
import { filterProducts } from '../../src/utils/filter-products'
import type { Product } from '../../src/components/types'

const createMockProduct = (overrides: Partial<Product> = {}): Product => ({
	id: 1,
	title: 'Product',
	price: 50,
	category: 'electronics',
	rating: 4,
	description: '',
	discountPercentage: 0,
	stock: 10,
	tags: [],
	brand: '',
	sku: '',
	weight: 0,
	dimensions: { width: 0, height: 0, depth: 0 },
	warrantyInformation: '',
	shippingInformation: '',
	availabilityStatus: '',
	reviews: [],
	returnPolicy: '',
	minimumOrderQuantity: 1,
	meta: { createdAt: '', updatedAt: '', barcode: '', qrCode: '' },
	images: [],
	thumbnail: '',
	...overrides,
})

describe('filter-products', () => {
	it('returns only products below 100', () => {
		const products: Product[] = [
			createMockProduct({ id: 1, title: 'Product 1', price: 50 }),
			createMockProduct({ id: 2, title: 'Product 2', price: 150 }),
			createMockProduct({ id: 3, title: 'Product 3', price: 75 }),
		]
		const filtered = filterProducts(products, 100)
		expect(filtered).toHaveLength(2)
		expect(filtered).toEqual([
			createMockProduct({ id: 1, title: 'Product 1', price: 50 }),
			createMockProduct({ id: 3, title: 'Product 3', price: 75 }),
		])
	})
})
