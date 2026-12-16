import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import Loading from '../components/Loading'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    let active = true
    setLoading(true)
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(response => { if (!response.ok) throw new Error('Product not found.'); return response.json() })
      .then(data => { if (active) setProduct(data) })
      .catch(err => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  if (loading) return <div className="container page-section"><Loading /></div>
  if (error || !product) return <div className="container page-section status-panel error">{error || 'Product not found.'} <Link to="/products">Back to shop</Link></div>
  return <section className="container detail-layout page-section">
    <div className="detail-image"><img src={product.image} alt={product.title} /></div>
    <div className="detail-copy"><Link className="text-link" to="/products">← Back to shop</Link><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><div className="rating">★ {product.rating?.rate ?? '—'} <span>({product.rating?.count ?? 0} reviews)</span></div><p className="detail-description">{product.description}</p><div className="detail-price">${product.price.toFixed(2)}</div><button className="button button-dark" onClick={() => addToCart(product)}>Add to cart</button></div>
  </section>
}