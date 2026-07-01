import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LoadingScreen from './components/common/LoadingScreen'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import AboutPage from './pages/AboutPage'
import GalleryPage from './pages/GalleryPage'
import ReservationPage from './pages/ReservationPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const location = useLocation()

  return (
    <>
      {/* Cinematic loading screen — shown once on initial load */}
      <LoadingScreen />

      <Navbar />

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"            element={<HomePage />} />
            <Route path="/menu"        element={<MenuPage />} />
            <Route path="/about"       element={<AboutPage />} />
            <Route path="/gallery"     element={<GalleryPage />} />
            <Route path="/reservation" element={<ReservationPage />} />
            <Route path="/contact"     element={<ContactPage />} />
            <Route path="*"            element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </>
  )
}
