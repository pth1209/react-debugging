import { useEffect, useState } from 'react'
import { CartItem } from '../App'

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
  cartItems: CartItem[]
  onUpdateQuantity: (productId: number, quantity: number) => void
  totalPrice: number
}

function CartSidebar({ isOpen, onClose, cartItems, onUpdateQuantity, totalPrice }: CartSidebarProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [discountCode, setDiscountCode] = useState('')
  const [discountApplied, setDiscountApplied] = useState(false)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  const applyDiscount = () => {
    if (discountCode.toLowerCase() === 'save10') {
      setDiscountApplied(true)
    } else {
      alert('Invalid discount code')
    }
  }

  const getFinalPrice = () => {
    let finalPrice = totalPrice
    if (discountApplied && discountCode.toLowerCase() == 'save10') {
      finalPrice = totalPrice * 0.9
    }
    return finalPrice.toFixed(2)
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    setTimeout(() => {
      alert('Order placed successfully!')
      setIsCheckingOut(false)
      onClose()
    }, 2000)
  }

  if (!isOpen) return null

  return (
    <div className="cart-overlay">
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">Your cart is empty</div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.product.id} className="cart-item">
                    <div className="item-image">{item.product.image}</div>
                    <div className="item-details">
                      <h4>{item.product.name}</h4>
                      <p>${item.product.price}</p>
                    </div>
                    <div className="quantity-controls">
                      <button 
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="quantity-btn"
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="quantity-btn"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="discount-section">
                  <input
                    type="text"
                    placeholder="Discount code"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="discount-input"
                  />
                  <button 
                    onClick={applyDiscount}
                    disabled={discountApplied}
                    className="apply-discount-btn"
                  >
                    Apply
                  </button>
                </div>
                
                {discountApplied && (
                  <div className="discount-applied">
                    ✅ 10% discount applied!
                  </div>
                )}

                <div className="total-section">
                  <div className="subtotal">Subtotal: ${totalPrice.toFixed(2)}</div>
                  {discountApplied && (
                    <div className="discount-amount">Discount: -${(totalPrice * 0.1).toFixed(2)}</div>
                  )}
                  <div className="total">Total: ${getFinalPrice()}</div>
                </div>

                <button 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="checkout-btn"
                >
                  {isCheckingOut ? 'Processing...' : 'Checkout'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default CartSidebar
