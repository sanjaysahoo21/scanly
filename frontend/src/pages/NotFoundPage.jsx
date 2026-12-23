import { Link } from 'react-router-dom'
import '../styles/auth.css'

function NotFoundPage() {
  return (
    <main className="auth-page not-found-page">
      <div className="auth-decoration" />
      <div className="auth-decoration-2" />

      <section className="auth-container not-found-container" aria-labelledby="not-found-title">
        <div className="auth-brand">
          <div className="auth-brand-icon">S</div>
          <span className="auth-brand-text">Scanly</span>
        </div>

        <div className="auth-card not-found-card">
          <p className="not-found-code">404</p>
          <h1 id="not-found-title">Page not found</h1>
          <p>The page you requested does not exist or may have moved.</p>
          <Link className="btn btn-primary btn-lg not-found-link" to="/">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  )
}

export default NotFoundPage
