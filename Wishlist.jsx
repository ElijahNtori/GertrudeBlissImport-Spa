import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import { Link } from 'react-router-dom'

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useStore()

  const wishlistProducts = products.filter(p => wishlist.includes(p.id))

  if (wishlistProducts.length === 0) {
    return (
      <main>
        <div className="container">
          <h1>My Saved Wishlist</h1>
          <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>❤️</div>
            <h2>Your wishlist is empty</h2>
            <p style={{ color: '#888', marginBottom: '20px' }}>Save items you love by clicking the heart icon!</p>
            <Link to="/" className="btn btn-primary">Browse Products</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="container">
        <h1>My Saved Wishlist ({wishlistProducts.length} items)</h1>
        <div className="grid grid-4">
          {wishlistProducts.map(product => (
            <div key={product.id} className="card product-card">
              <img src={product.image} alt={product.title} className="product-image" />
              <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-title">{product.title}</h3>
                <p className="product-price">{product.currency} {product.price}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <button 
                    className="btn btn-primary" 
                    onClick={() => addToCart(product.id)}
                    style={{ flex: 1 }}
                  >
                    Add to Cart
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => removeFromWishlist(product.id)}
                    style={{ color: '#ef4444' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Wishlist
