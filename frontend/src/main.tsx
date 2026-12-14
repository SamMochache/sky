import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

import HomePage from './pages/HomePage'
import BookPickupPage from './pages/BookPickupPage'
import './styles/theme.css'

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (nextPath: string) => {
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isBooking = path.replace(/\/+$/, '').endsWith('/book-a-pickup')

  return isBooking ? (
    <BookPickupPage
      step="service"
      service="wash-fold"
      onExit={() => navigate('/')}
    />
  ) : (
    <HomePage onBook={() => navigate('/pages/book-a-pickup/')} />
  )
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element')
createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
