import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import { useProducts } from '../hooks/useProducts'

export default function Home() {
  const { products, loading, error } = useProducts()
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <p className="eyebrow light">THE EVERYDAY EDIT</p>
          <h1>Find your next<br /><em>favorite thing.</em></h1>
          <p className="hero-copy">A little inspiration for better everyday living. Explore thoughtful picks across style, tech and more.</p>
          <Link className="button button-light" to="/products">Explore the collection <span>→</span></Link>
        </div>
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      </section>
      <section className="section container">
        <div className="section-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Popular picks</h2></div><Link className="text-link" to="/products">View all products →</Link></div>
        {loading ? <Loading /> : error ? <div className="status-panel error">{error}</div> : <div className="product-grid">{products.slice(0, 4).map(product => <ProductCard key={product.id} product={product} />)}</div>}
      </section>
      <section className="promise-band"><div className="container promise-grid"><div><span>01</span><strong>Easy discovery</strong><p>Find useful things without the fuss.</p></div><div><span>02</span><strong>Simple shopping</strong><p>Keep your favorites together in one cart.</p></div><div><span>03</span><strong>Made for every screen</strong><p>A smooth experience on mobile and desktop.</p></div></div></section>
    </>
  )
}