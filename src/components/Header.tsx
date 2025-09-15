import { User } from '../App'

interface HeaderProps {
  user: User | null
  cartItemsCount: number
  onCartOpen: () => void
  onAuthOpen: () => void
  onLogout: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

function Header({ 
  user, 
  cartItemsCount, 
  onCartOpen, 
  onAuthOpen, 
  onLogout, 
  searchQuery, 
  onSearchChange 
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">🛍️ ShopEasy</h1>
        
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="header-actions">
          {user ? (
            <div className="user-menu">
              <span className="user-greeting">Hello, {user.name}!</span>
              <button onClick={onLogout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <button onClick={onAuthOpen} className="login-btn">Login</button>
          )}
          
          <button onClick={onCartOpen} className="cart-btn">
            🛒 Cart ({cartItemsCount})
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
