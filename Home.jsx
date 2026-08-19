import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import { Link } from 'react-router-dom'

function Home() {
  const { addToCart, toggleWishlist, isInWishlist } = useStore()

  return (
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to Gertrude Bliss Import</h1>
            <p>Ghana's premier online luxury lifestyle store</p>
            <button className="btn btn-primary">Shop Now</button>
          </div>
        </div>
      </section>
      
      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          <div className="grid grid-4">
            {products.map(product => (
              <div key={product.id} className="card product-card">
                <img src={product.image} alt={product.title} className="product-image" />
                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-price-row">
                    <p className="product-price">{product.currency} {product.price}</p>
                    <button 
                      className="wishlist-btn"
                      onClick={() => toggleWishlist(product.id)}
                      style={{ color: isInWishlist(product.id) ? '#ff6b6b' : 'white' }}
                    >
                      {isInWishlist(product.id) ? '❤️' : '🤍'}
                    </button>
                  </div>
                  <button 
                    className="btn btn-primary" 
                    onClick={() => addToCart(product.id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
