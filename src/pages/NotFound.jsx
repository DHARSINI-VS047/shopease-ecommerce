import { Link } from 'react-router-dom'
export default function NotFound() {
  return <div className="container page-section empty-cart"><p className="eyebrow">404 ERROR</p><h1>That page wandered off.</h1><p className="muted">Let's get you back to something good.</p><Link className="button button-dark" to="/">Return home</Link></div>
}