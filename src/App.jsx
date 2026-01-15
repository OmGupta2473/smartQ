import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage' // Import the new AuthPage
import ShopPage from './pages/ShopPage'
import StatusPage from './pages/StatusPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} /> {/* New Authentication Route */}
      <Route path="/shop/:id" element={<ShopPage />} />
      <Route path="/status/:id" element={<StatusPage />} />
    </Routes>
  )
}