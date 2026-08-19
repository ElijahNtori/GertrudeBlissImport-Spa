import { useState } from 'react'
import { Link } from 'react-router-dom'

function NavigationDrawer() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className={`nav-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2>Gertrude Bliss Import</h2>
          <button className="close-drawer" onClick={() => setIsOpen(false)}>✕</button>
        </div>
        <div className="drawer-content">
          <div className="user-section">
            <p>Not Logged In</p>
            <Link to="/login" className="btn btn-primary">Sign In</Link>
          </div>
          <nav className="drawer-nav">
            <Link to="/" className="drawer-item">🏠 Home Page</Link>
            <Link to="/" className="drawer-item">📦 Catalog & Deals</Link>
            <a href="#" className="drawer-item special">
              🎬 Movies Section
              <span className="badge">Coming Soon</span>
            </a>
            <a href="#" className="drawer-item">📚 Books Library</a>
            <a href="#" className="drawer-item">🏷️ Top Deals & Discounts</a>
            <a href="#" className="drawer-item special">
              🚢 Direct Imports (Preorder)
              <span className="badge">45-60 DAYS</span>
            </a>
            <a href="#" className="drawer-item special">
              🎨 Request Customization
            </a>
            <Link to="/reviews" className="drawer-item">⭐ Customer Reviews</Link>
            <Link to="/soulfood" className="drawer-item">🍲 Soul Food</Link>
            <Link to="/earn" className="drawer-item special">
              💰 Earn with us
              <span className="badge">SIDE HUSTLE</span>
            </Link>
            <Link to="/apply-pr" className="drawer-item special">
              📝 Apply for PR
              <span className="badge">SOON</span>
            </Link>
            <Link to="/orders" className="drawer-item">📦 My Orders & Live Tracking</Link>
            <Link to="/wishlist" className="drawer-item">
              ❤️ My Saved Wishlist
              <span className="wishlist-count">0 saved</span>
            </Link>
            <Link to="/settings" className="drawer-item">⚙️ Settings & Legal Policies</Link>
          </nav>
          <div className="drawer-section">
            <h3>PRODUCT CATEGORIES</h3>
            <div className="category-list">
              <Link to="/?category=beauty" className="category-item">Beauty</Link>
              <Link to="/?category=shoes" className="category-item">Shoes</Link>
              <Link to="/?category=bags" className="category-item">Bags</Link>
              <Link to="/?category=kitchen" className="category-item">Kitchen</Link>
              <Link to="/?category=electronics" className="category-item">Electronics</Link>
            </div>
          </div>
        </div>
      </div>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)}></div>
    </>
  )
}

export default NavigationDrawer
