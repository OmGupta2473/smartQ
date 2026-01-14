import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import ShopPage from './pages/ShopPage'
import StatusPage from './pages/StatusPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      {/* Placeholders for routes you might use later */}
      <Route path="/shop/:id" element={<ShopPage />} />
      <Route path="/status/:id" element={<StatusPage />} />
    </Routes>
  )
}