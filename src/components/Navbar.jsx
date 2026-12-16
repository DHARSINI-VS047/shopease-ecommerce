import { NavLink, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count } = useCart()
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand"><span className="brand-mark">S</span> ShopEase</Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/cart" className="cart-link">Cart <span className="cart-count">{count}</span></NavLink>
        </nav>
      </div>
    </header>
  )
}