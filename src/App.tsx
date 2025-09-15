import { useState, useEffect } from 'react'
import Header from './components/Header'
import ProductCatalog from './components/ProductCatalog'
import CartSidebar from './components/CartSidebar'
import AuthModal from './components/AuthModal'

export interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  rating: number
  stock: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: number
  name: string
  email: string
}

const mockProducts: Product[] = [
  { id: 1, name: 'Wireless Headphones', price: 99.99, image: '🎧', category: 'Electronics', rating: 4.5, stock: 15 },
  { id: 2, name: 'Running Shoes', price: 129.99, image: '👟', category: 'Sports', rating: 4.8, stock: 8 },
  { id: 3, name: 'Coffee Mug', price: 19.99, image: '☕', category: 'Home', rating: 4.2, stock: 25 },
  { id: 4, name: 'Laptop Stand', price: 49.99, image: '💻', category: 'Electronics', rating: 4.6, stock: 12 },
  { id: 5, name: 'Yoga Mat', price: 34.99, image: '🧘', category: 'Sports', rating: 4.4, stock: 20 },
  { id: 6, name: 'Book Light', price: 24.99, image: '💡', category: 'Home', rating: 4.1, stock: 30 }
]

function App() {
  const [products] = useState<Product[]>(mockProducts)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.product.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += 1
      setCart([...cart])
    } else {
      setCart([...cart, { product, quantity: 1 }])
    }
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.product.id !== productId))
    } else {
      const updatedCart = cart.map(item => 
        item.product.id === productId 
          ? { ...item, quantity }
          : item
      )
      setCart(updatedCart)
    }
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0)
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const login = (email: string, password: string) => {
    setTimeout(() => {
      setUser({ id: 1, name: 'John Doe', email })
      setIsAuthModalOpen(false)
    }, 1000)
  }

  const logout = () => {
    setUser(null)
    setCart([])
  }

  return (
    <div className="app">
      <Header
        user={user}
        cartItemsCount={getTotalItems()}
        onCartOpen={() => setIsCartOpen(true)}
        onAuthOpen={() => setIsAuthModalOpen(true)}
        onLogout={logout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="main-content">
        <ProductCatalog
          products={filteredProducts}
          onAddToCart={addToCart}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </main>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        totalPrice={getTotalPrice()}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={login}
      />
    </div>
  )
}

export default App