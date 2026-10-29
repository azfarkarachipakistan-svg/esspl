import { useEffect } from 'react'
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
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
import DynamicPage from './pages/DynamicPage.jsx'
import AnnouncementPopup from './components/AnnouncementPopup.jsx'

// ESS-Track Modular Section
import {
  ESSTrackHome,
  ESSTrackPackages,
  ESSTrackHardware,
  ESSTrackStories,
  ESSTrackContact,
  AdminESSTrackHub,
  AdminESSTrackOrders,
  AdminESSTrackPackages,
  AdminESSTrackStories,
  AdminESSTrackFaqs
} from './esstrack'


// Admin Portal Imports
import { CMSProvider } from './context/CMSContext.jsx'
import { AdminAuthProvider } from './admin/context/AdminAuthContext.jsx'
import AdminGuard from './admin/components/AdminGuard.jsx'
import AdminLayout from './admin/components/AdminLayout.jsx'
import AdminLogin from './admin/pages/AdminLogin.jsx'
import AdminDashboard from './admin/pages/AdminDashboard.jsx'
import AdminNavigation from './admin/pages/AdminNavigation.jsx'
import AdminPages from './admin/pages/AdminPages.jsx'
import AdminPageEditor from './admin/pages/AdminPageEditor.jsx'
import AdminPopups from './admin/pages/AdminPopups.jsx'
import AdminServices from './admin/pages/AdminServices.jsx'
import AdminProducts from './admin/pages/AdminProducts.jsx'
import AdminJournal from './admin/pages/AdminJournal.jsx'
import AdminMedia from './admin/pages/AdminMedia.jsx'
import AdminRfqs from './admin/pages/AdminRfqs.jsx'
import AdminLeads from './admin/pages/AdminLeads.jsx'
import AdminCareers from './admin/pages/AdminCareers.jsx'
import AdminLeadership from './admin/pages/AdminLeadership.jsx'
import AdminDeployments from './admin/pages/AdminDeployments.jsx'
import AdminFaqs from './admin/pages/AdminFaqs.jsx'
import AdminStats from './admin/pages/AdminStats.jsx'
import AdminSettings from './admin/pages/AdminSettings.jsx'
import AdminUsers from './admin/pages/AdminUsers.jsx'
import AdminAudit from './admin/pages/AdminAudit.jsx'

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

function AppContent() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')

  // In Admin section, hide public Navbar, Footer, and MobileBar
  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route
          path="/admin"
          element={
            <AdminGuard>
              <AdminLayout />
            </AdminGuard>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="navigation" element={<AdminNavigation />} />
          <Route path="pages" element={<AdminPages />} />
          <Route path="pages/:slug" element={<AdminPageEditor />} />
          <Route path="popups" element={<AdminPopups />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="journal" element={<AdminJournal />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="media" element={<AdminMedia />} />
          <Route path="rfq" element={<AdminRfqs />} />
          <Route path="leads" element={<AdminLeads />} />
          <Route path="careers" element={<AdminCareers />} />
          <Route path="leadership" element={<AdminLeadership />} />
          <Route path="deployments" element={<AdminDeployments />} />
          <Route path="faqs" element={<AdminFaqs />} />
          <Route path="stats" element={<AdminStats />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="audit" element={<AdminAudit />} />
          <Route path="esstrack" element={<AdminESSTrackHub />} />
          <Route path="esstrack-orders" element={<AdminESSTrackOrders />} />
          <Route path="esstrack-packages" element={<AdminESSTrackPackages />} />
          <Route path="esstrack-stories" element={<AdminESSTrackStories />} />
          <Route path="esstrack-faqs" element={<AdminESSTrackFaqs />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    )
  }

  return (
    <>
      <ScrollManager />
      <AnnouncementPopup />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/ess-track" element={<ESSTrackHome />} />
          <Route path="/ess-track/packages" element={<ESSTrackPackages />} />
          <Route path="/ess-track/hardware" element={<ESSTrackHardware />} />
          <Route path="/ess-track/stories" element={<ESSTrackStories />} />
          <Route path="/ess-track/contact" element={<ESSTrackContact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/it-consultancy" element={<ITConsultancy />} />
          <Route path="/it-services" element={<ITConsultancy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="/p/:slug" element={<DynamicPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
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
    <CMSProvider>
      <AdminAuthProvider>
        <HashRouter>
          <AppContent />
        </HashRouter>
      </AdminAuthProvider>
    </CMSProvider>
  )
}

