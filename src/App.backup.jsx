import { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import MobileBar from './components/MobileBar.jsx'
import Home from './pages/Home.jsx'
import Solutions from './pages/Solutions.jsx'
import Products from './pages/Products.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Portal from './pages/Portal.jsx'
import ITConsultancy from './pages/ITConsultancy.jsx'
import Careers from './pages/Careers.jsx'
import Blog from './pages/Blog.jsx'

gsap.registerPlugin(ScrollTrigger)

let lenis = null
export const getLenis = () => lenis

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el && lenis) setTimeout(() => lenis.scrollTo(el, { offset: -90 }), 80)
      else if (el) setTimeout(() => el.scrollIntoView(), 80)
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

export default function App() {
  useEffect(() => {
    lenis = new Lenis({ smoothWheel: true, lerp: 0.09 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenis = null
    }
  }, [])

  return (
    <HashRouter>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/products" element={<Products />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/it-consultancy" element={<ITConsultancy />} />
          <Route path="/it-services" element={<ITConsultancy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <MobileBar />
    </HashRouter>
  )
}
