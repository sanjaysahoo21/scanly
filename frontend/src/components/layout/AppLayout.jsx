import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import '../../styles/layout.css'

function AppLayout({ children }) {
  const demoMode = import.meta.env.VITE_DEMO_MODE === 'true'

  return (
    <div className="app-shell">
      {demoMode && (
        <div
          role="status"
          style={{
            background: '#fff7ed',
            borderBottom: '1px solid #fed7aa',
            color: '#9a3412',
            fontSize: '0.875rem',
            padding: '0.65rem 1rem',
            textAlign: 'center',
          }}
        >
          <strong>Local demo mode:</strong> sample data only. Changes are temporary and do not contact the backend.
        </div>
      )}
      <Navbar />
      <main className="app-main">
        {children || <Outlet />}
      </main>
    </div>
  )
}

export default AppLayout
