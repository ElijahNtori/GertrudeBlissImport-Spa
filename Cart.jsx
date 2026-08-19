import { products } from '../data/products'
import { useStore } from '../context/StoreContext'

function Cart() {
  const { cart, removeFromCart, updateCartQuantity, clearCart } = useStore()

  const cartItems = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.id)
  })).filter(item => item.product)

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  const total = subtotal

  if (cartItems.length === 0) {
    return (
      <main>
        <div className="container">
          <h1>Shopping Cart</h1>
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>🛒</div>
            <h2>Your cart is empty</h2>
            <p style={{ color: '#888', marginBottom: '20px' }}>Add some products to get started!</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="container">
        <h1>Shopping Cart</h1>
        <div className="grid grid-2" style={{ gap: '32px' }}>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="card" style={{ display: 'flex', gap: '16px', padding: '16px' }}>
                <img 
                  src={item.product.image} 
                  alt={item.product.title} 
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: 'white', marginBottom: '8px' }}>{item.product.title}</h3>
                  <p style={{ color: '#667eea', fontWeight: 'bold', marginBottom: '12px' }}>
                    {item.product.currency} {item.product.price}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      style={{ padding: '4px 12px' }}
                    >
                      -
                    </button>
                    <span style={{ color: 'white' }}>{item.quantity}</span>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      style={{ padding: '4px 12px' }}
                    >
                      +
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => removeFromCart(item.id)}
                      style={{ marginLeft: 'auto', padding: '4px 12px', color: '#ef4444' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button 
              className="btn btn-secondary" 
              onClick={clearCart}
              style={{ width: '100%', marginTop: '16px' }}
            >
              Clear Cart
            </button>
          </div>
          
          <div className="order-summary">
            <div className="card">
              <h2 style={{ color: 'white', marginBottom: '20px' }}>Order Summary</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#888' }}>Subtotal</span>
                <span style={{ color: 'white' }}>{products[0].currency} {subtotal.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#888' }}>Shipping</span>
                <span style={{ color: 'white' }}>Free</span>
              </div>
              <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: '16px', marginTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
                  <span style={{ color: 'white' }}>Total</span>
                  <span style={{ color: '#667eea' }}>{products[0].currency} {total.toLocaleString()}</span>
                </div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Cart
