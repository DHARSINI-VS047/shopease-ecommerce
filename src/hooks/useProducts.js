import { useEffect, useState } from 'react'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      try {
        setLoading(true)
        setError('')
        const [productResponse, categoryResponse] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('https://fakestoreapi.com/products/categories'),
        ])
        if (!productResponse.ok || !categoryResponse.ok) throw new Error('Could not load products. Please try again.')
        const [productData, categoryData] = await Promise.all([productResponse.json(), categoryResponse.json()])
        if (active) { setProducts(productData); setCategories(categoryData) }
      } catch (err) {
        if (active) setError(err.message || 'Something went wrong.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [])

  return { products, categories, loading, error }
}