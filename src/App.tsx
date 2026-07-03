import { useState, useCallback } from 'react'
import { Routes, Route, useLocation, Outlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import Preloader from './components/Preloader'
import Particles from './components/Particles'
import LeadCapture from './components/LeadCapture'
import AIRecommendations from './components/AIRecommendations'
import RouteScrollToTop from './components/RouteScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Properties from './pages/Properties'
import PropertyDetail from './pages/PropertyDetail'
import Blog from './pages/Blog'
import BlogDetail from './pages/BlogDetail'
import Areas from './pages/Areas'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import AIAdvisor from './pages/AIAdvisor'
import MortgageCalculator from './pages/MortgageCalculator'
import ROICalculator from './pages/ROICalculator'
import Team from './pages/Team'
import Careers from './pages/Careers'
import CSR from './pages/CSR'
import UserLogin from './pages/auth/Login'
import Register from './pages/auth/Register'
import UserDashboard from './pages/user/Dashboard'
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
// Batch 1
import AreaDetail from './pages/AreaDetail'
import ServiceDetail from './pages/ServiceDetail'
import MarketReports from './pages/MarketReports'
import News from './pages/News'
import Investors from './pages/Investors'
import Partners from './pages/Partners'
import FAQ from './pages/FAQ'
import HelpCenter from './pages/HelpCenter'
import VirtualTour from './pages/VirtualTour'
import CompareProperties from './pages/CompareProperties'
// Batch 2
import Gallery from './pages/Gallery'
import Testimonials from './pages/Testimonials'
import Agents from './pages/Agents'
import Developments from './pages/Developments'
import OffPlan from './pages/OffPlan'
import LuxuryCollection from './pages/LuxuryCollection'
import Commercial from './pages/Commercial'
import PropertyManagement from './pages/PropertyManagement'
import LandForSale from './pages/LandForSale'
// Batch 3
import BuyingGuide from './pages/BuyingGuide'
import SellingGuide from './pages/SellingGuide'
import RentalGuide from './pages/RentalGuide'
import MortgageGuide from './pages/MortgageGuide'
import InvestmentGuide from './pages/InvestmentGuide'
import ExpatGuide from './pages/ExpatGuide'
import Auction from './pages/Auction'
import ShortTermRental from './pages/ShortTermRental'
import TenantServices from './pages/TenantServices'
import LandlordServices from './pages/LandlordServices'
// Batch 4
import InteriorDesign from './pages/InteriorDesign'
import LegalServices from './pages/LegalServices'
import HomeLoans from './pages/HomeLoans'
import Insurance from './pages/Insurance'
import MovingServices from './pages/MovingServices'
import PropertyInspection from './pages/PropertyInspection'
import NeighborhoodGuide from './pages/NeighborhoodGuide'
import MarketTrends from './pages/MarketTrends'

function App() {
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  const handleComplete = useCallback(() => setLoading(false), [])

  return (
    <AuthProvider>
      {loading && <Preloader onComplete={handleComplete} />}

      <Particles count={25} />

        <div className="relative z-10">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="services/:id" element={<ServiceDetail />} />
              <Route path="projects" element={<Projects />} />
              <Route path="contact" element={<Contact />} />
              <Route path="properties" element={<Properties />} />
              <Route path="properties/:id" element={<PropertyDetail />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:id" element={<BlogDetail />} />
              <Route path="areas" element={<Areas />} />
              <Route path="areas/:id" element={<AreaDetail />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="ai-advisor" element={<AIAdvisor />} />
              <Route path="mortgage-calculator" element={<MortgageCalculator />} />
              <Route path="roi-calculator" element={<ROICalculator />} />
              <Route path="team" element={<Team />} />
              <Route path="careers" element={<Careers />} />
              <Route path="csr" element={<CSR />} />
              <Route path="login" element={<UserLogin />} />
              <Route path="register" element={<Register />} />
              <Route path="dashboard" element={<UserDashboard />} />
              {/* Batch 1 */}
              <Route path="market-reports" element={<MarketReports />} />
              <Route path="news" element={<News />} />
              <Route path="investors" element={<Investors />} />
              <Route path="partners" element={<Partners />} />
              <Route path="faq" element={<FAQ />} />
              <Route path="help" element={<HelpCenter />} />
              <Route path="virtual-tour" element={<VirtualTour />} />
              <Route path="compare" element={<CompareProperties />} />
              {/* Batch 2 */}
              <Route path="gallery" element={<Gallery />} />
              <Route path="testimonials" element={<Testimonials />} />
              <Route path="agents" element={<Agents />} />
              <Route path="developments" element={<Developments />} />
              <Route path="off-plan" element={<OffPlan />} />
              <Route path="luxury" element={<LuxuryCollection />} />
              <Route path="commercial" element={<Commercial />} />
              <Route path="property-management" element={<PropertyManagement />} />
              <Route path="land" element={<LandForSale />} />
              {/* Batch 3 */}
              <Route path="buying-guide" element={<BuyingGuide />} />
              <Route path="selling-guide" element={<SellingGuide />} />
              <Route path="rental-guide" element={<RentalGuide />} />
              <Route path="mortgage-guide" element={<MortgageGuide />} />
              <Route path="investment-guide" element={<InvestmentGuide />} />
              <Route path="expat-guide" element={<ExpatGuide />} />
              <Route path="auction" element={<Auction />} />
              <Route path="short-term-rental" element={<ShortTermRental />} />
              <Route path="tenant-services" element={<TenantServices />} />
              <Route path="landlord-services" element={<LandlordServices />} />
              {/* Batch 4 */}
              <Route path="interior-design" element={<InteriorDesign />} />
              <Route path="legal-services" element={<LegalServices />} />
              <Route path="home-loans" element={<HomeLoans />} />
              <Route path="insurance" element={<Insurance />} />
              <Route path="moving" element={<MovingServices />} />
              <Route path="property-inspection" element={<PropertyInspection />} />
              <Route path="neighborhood-guide" element={<NeighborhoodGuide />} />
              <Route path="market-trends" element={<MarketTrends />} />
            </Route>
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
      </div>
    </AuthProvider>
  )
}

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <Chatbot />
      <LeadCapture />
      <AIRecommendations />
      <RouteScrollToTop />
    </>
  )
}

export default App
