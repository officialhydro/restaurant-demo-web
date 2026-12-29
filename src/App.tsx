import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { MobileFloatingActions } from './components/MobileFloatingActions'
import { Navbar } from './components/Navbar'
import { ThemeProvider } from './context/ThemeContext'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { Menu } from './pages/Menu'
import { Welcome } from './pages/Welcome'

function ScrollToTop() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    if (!search) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname, search])
  return null
}

function AppShell() {
  const { pathname } = useLocation()
  const isWelcome = pathname === '/welcome'

  if (isWelcome) {
    return (
      <div className="surface-main theme-transition min-h-screen">
        <ScrollToTop />
        <Welcome />
      </div>
    )
  }

  return (
    <div className="surface-main theme-transition flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
      <MobileFloatingActions />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  )
}
