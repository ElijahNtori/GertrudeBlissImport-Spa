import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Header from './components/Header'
import Footer from './components/Footer'
import NavigationDrawer from './components/NavigationDrawer'
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Admin from './pages/Admin'
import Wishlist from './pages/Wishlist'
import Login from './pages/Login'
import Settings from './pages/Settings'
import Reviews from './pages/Reviews'
import SoulFood from './pages/SoulFood'
import Earn from './pages/Earn'
import ApplyPR from './pages/ApplyPR'
import Orders from './pages/Orders'

function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="app">
          <Header />
          <NavigationDrawer />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/login" element={<Login />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/soulfood" element={<SoulFood />} />
            <Route path="/earn" element={<Earn />} />
            <Route path="/apply-pr" element={<ApplyPR />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </StoreProvider>
  )
}

export default App
