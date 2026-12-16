import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, total, changeQuantity, removeFromCart, clearCart } = useCart()
  return <section className="container page-section">
    <div className="section-heading"><div><p className="eyebrow">YOUR SELECTION</p><h1>Shopping cart</h1></div></div>
    {!items.length ? <div className="empty-cart"><div className="empty-icon">♡</div><h2>Your cart is waiting</h2><p className="muted">Discover something lovely and add it here.</p><Link className="button button-dark" to="/products">Browse products</Link></div> :
      <div className="cart-layout"><div className="cart-items">{items.map(item => <article className="cart-item" key={item.id}><img src={item.image} alt={item.title} /><div className="cart-item-copy"><h3>{item.title}</h3><p>${item.price.toFixed(2)}</p><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button></div></div><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></article>)}<button className="text-link clear-button" onClick={clearCart}>Clear cart</button></div><aside className="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><div><span>Shipping</span><strong>Free</strong></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="button button-dark full-button" onClick={() => window.alert('Thanks! This demo does not process real payments.')}>Continue to checkout</button><p className="fine-print">Demo checkout only. No payment will be collected.</p></aside></div>}
  </section>
}