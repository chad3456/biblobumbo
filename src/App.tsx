import { lazy, Suspense } from 'react'
import { Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const Studio = lazy(() => import('./pages/Studio'))
const Garba = lazy(() => import('./pages/Garba'))
const Diwali = lazy(() => import('./pages/Diwali'))
const Brawl = lazy(() => import('./pages/Brawl'))
const Shilpa = lazy(() => import('./pages/Shilpa'))
const CardGame = lazy(() => import('./pages/CardGame'))
const Shelf = lazy(() => import('./pages/Shelf'))
const Jinx = lazy(() => import('./pages/Jinx'))
const Twist = lazy(() => import('./pages/Twist'))

// The site is the Against Morality product page for now. Flip this to bring back the festival games.
const SHOW_OTHER_PAGES = false

function Loading() {
  return (
    <div className="loading">
      <div className="diya-loader">🪔</div>
      <p>lighting the diyas…</p>
    </div>
  )
}

const FULLSCREEN = new Set(['/garba', '/diwali', '/brawl', '/shilpa'])

export default function App() {
  const { pathname } = useLocation()
  if (!SHOW_OTHER_PAGES) {
    return (
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<CardGame />} />
          <Route path="/shelf" element={<Shelf />} />
          <Route path="/jinx" element={<Jinx />} />
          <Route path="/twist" element={<Twist />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    )
  }
  return (
    <div className={`shell ${FULLSCREEN.has(pathname) ? 'fullscreen' : ''}`}>
      <header className="topbar">
        <NavLink to="/" className="logo">
          <span className="logo-mark" aria-hidden>🪔</span>
          Utsav<span className="nav-long"> Bricks</span>
        </NavLink>
        <nav>
          <NavLink to="/" end>🏠<span className="nav-long"> Home</span></NavLink>
          <NavLink to="/studio">🧵<span className="nav-long"> Studio</span></NavLink>
          <NavLink to="/garba">💃<span className="nav-long"> Garba</span></NavLink>
          <NavLink to="/diwali">🪔<span className="nav-long"> Diwali</span></NavLink>
          <NavLink to="/brawl">👊<span className="nav-long"> Brawl</span></NavLink>
          <NavLink to="/shilpa">🛕<span className="nav-long"> Shilpa</span></NavLink>
        </nav>
      </header>
      <main>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/garba" element={<Garba />} />
            <Route path="/diwali" element={<Diwali />} />
            <Route path="/brawl" element={<Brawl />} />
            <Route path="/shilpa" element={<Shilpa />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}
