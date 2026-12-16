import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import { useProducts } from '../hooks/useProducts'

export default function Products() {
  const { products, categories, loading, error } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const filtered = useMemo(() => products.filter(product =>
    (category === 'all' || product.category === category) &&
    product.title.toLowerCase().includes(search.toLowerCase())
  ), [products, category, search])

  return <section className="section container page-section">
    <div className="section-heading"><div><p className="eyebrow">THE SHOP</p><h1>All products</h1><p className="muted">Browse the collection and find something you love.</p></div></div>
    <div className="toolbar"><label className="search-box"><span>⌕</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search products…" aria-label="Search products" /></label><select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></div>
    {loading ? <Loading /> : error ? <div className="status-panel error">{error}</div> : filtered.length ? <div className="product-grid">{filtered.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className="status-panel">No products match your search. Try another term or category.</div>}
  </section>
}