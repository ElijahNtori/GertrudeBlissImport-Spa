import { useStore } from '../context/StoreContext'
import { Link } from 'react-router-dom'

function Header() {
  const { cartCount, wishlistCount } = useStore()

  return (
    <header>
      <div className="container">
        <div className="header-content">
          <button className="menu-toggle">☰</button>
          <Link to="/" className="logo">Gertrude Bliss Import</Link>
          <div className="header-icons">
            <Link to="/wishlist" className="icon-btn">
              ❤️ <span>{wishlistCount}</span>
            </Link>
            <Link to="/cart" className="icon-btn">
              🛒 <span>{cartCount}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
