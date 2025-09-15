import { useState, useEffect } from 'react'
import { Product } from '../App'

interface ProductCatalogProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

function ProductCatalog({ products, onAddToCart, selectedCategory, onCategoryChange }: ProductCatalogProps) {
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name')
  const [isLoading, setIsLoading] = useState(false)

  const categories = ['', 'Electronics', 'Sports', 'Home']

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }, [products, sortBy])

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name)
      case 'price':
        return a.price - b.price
      case 'rating':
        return b.rating - a.rating
      default:
        return 0
    }
  })

  if (isLoading) {
    return (
      <div className="catalog">
        <div className="loading">Loading products...</div>
      </div>
    )
  }

  return (
    <div className="catalog">
      <div className="catalog-controls">
        <div className="category-filter">
          <label>Category:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => onCategoryChange(e.target.value)}
            className="category-select"
          >
            <option value="">All Categories</option>
            {categories.slice(1).map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="sort-control">
          <label>Sort by:</label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value as 'name' | 'price' | 'rating')}
            className="sort-select"
          >
            <option value="name">Name</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {sortedProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.image}</div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">${product.price}</p>
              <div className="product-rating">
                {'⭐'.repeat(Math.floor(product.rating))} ({product.rating})
              </div>
              <p className="product-stock">
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </p>
              <button 
                onClick={() => onAddToCart(product)}
                disabled={product.stock === 0}
                className="add-to-cart-btn"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="no-products">
          No products found matching your criteria.
        </div>
      )}
    </div>
  )
}

export default ProductCatalog
