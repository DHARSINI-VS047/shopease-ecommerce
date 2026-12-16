import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-info">
        <p className="eyebrow">{product.category}</p>
        <h3><Link to={`/products/${product.id}`}>{product.title}</Link></h3>
        <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><button className="small-button" onClick={() => addToCart(product)}>Add</button></div>
      </div>
    </article>
  )
}