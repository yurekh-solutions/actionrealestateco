import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Globe, ChevronDown, Building2, Home, Key, Briefcase, MapPin, BookOpen, Wrench, BarChart3, Users } from 'lucide-react'

export default function Navbar() {
  const { isRTL, toggleLanguage } = useLanguage()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setIsOpen(false); setActiveDropdown(null) }, [location.pathname])

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveDropdown(key)
  }
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 200)
  }

  const megaMenus = [
    {
      key: 'properties', label: isRTL ? 'العقارات' : 'Properties', icon: Building2,
      items: [
        { to: '/properties', label: isRTL ? 'جميع العقارات' : 'All Properties', icon: Building2 },
        { to: '/luxury', label: isRTL ? 'المجموعة الفاخرة' : 'Luxury Collection', icon: Key },
        { to: '/commercial', label: isRTL ? 'تجاري' : 'Commercial', icon: Briefcase },
        { to: '/off-plan', label: isRTL ? 'على الخارطة' : 'Off-Plan', icon: Home },
        { to: '/land', label: isRTL ? 'أراضي للبيع' : 'Land For Sale', icon: MapPin },
        { to: '/developments', label: isRTL ? 'المشاريع التطويرية' : 'Developments', icon: Building2 },
        { to: '/auction', label: isRTL ? 'المزادات' : 'Auctions', icon: Key },
        { to: '/short-term-rental', label: isRTL ? 'إيجار قصير' : 'Short-Term Rental', icon: Home },
      ]
    },
    {
      key: 'services', label: isRTL ? 'الخدمات' : 'Services', icon: Wrench,
      items: [
        { to: '/services', label: isRTL ? 'جميع الخدمات' : 'All Services', icon: Wrench },
        { to: '/property-management', label: isRTL ? 'إدارة العقارات' : 'Property Management', icon: Building2 },
        { to: '/legal-services', label: isRTL ? 'الخدمات القانونية' : 'Legal Services', icon: BookOpen },
        { to: '/interior-design', label: isRTL ? 'التصميم الداخلي' : 'Interior Design', icon: Home },
        { to: '/property-inspection', label: isRTL ? 'فحص العقارات' : 'Property Inspection', icon: Building2 },
        { to: '/moving', label: isRTL ? 'خدمات النقل' : 'Moving Services', icon: Key },
        { to: '/insurance', label: isRTL ? 'التأمين' : 'Insurance', icon: Briefcase },
        { to: '/tenant-services', label: isRTL ? 'خدمات المستأجرين' : 'Tenant Services', icon: Users },
        { to: '/landlord-services', label: isRTL ? 'خدمات الملاك' : 'Landlord Services', icon: Users },
      ]
    },
    {
      key: 'insights', label: isRTL ? 'الرؤى' : 'Insights', icon: BarChart3,
      items: [
        { to: '/market-reports', label: isRTL ? 'تقارير السوق' : 'Market Reports', icon: BarChart3 },
        { to: '/market-trends', label: isRTL ? 'اتجاهات السوق' : 'Market Trends', icon: BarChart3 },
        { to: '/news', label: isRTL ? 'الأخبار' : 'News', icon: BookOpen },
        { to: '/investors', label: isRTL ? 'المستثمرون' : 'Investors', icon: Briefcase },
        { to: '/neighborhood-guide', label: isRTL ? 'دليل الأحياء' : 'Neighborhood Guide', icon: MapPin },
        { to: '/blog', label: isRTL ? 'المدونة' : 'Blog', icon: BookOpen },
      ]
    },
    {
      key: 'guides', label: isRTL ? 'الأدلة' : 'Guides', icon: BookOpen,
      items: [
        { to: '/buying-guide', label: isRTL ? 'دليل الشراء' : 'Buying Guide', icon: Home },
        { to: '/selling-guide', label: isRTL ? 'دليل البيع' : 'Selling Guide', icon: Key },
        { to: '/rental-guide', label: isRTL ? 'دليل الإيجار' : 'Rental Guide', icon: Building2 },
        { to: '/mortgage-guide', label: isRTL ? 'دليل التمويل' : 'Mortgage Guide', icon: Briefcase },
        { to: '/investment-guide', label: isRTL ? 'دليل الاستثمار' : 'Investment Guide', icon: BarChart3 },
        { to: '/expat-guide', label: isRTL ? 'دليل الوافدين' : 'Expat Guide', icon: Users },
        { to: '/home-loans', label: isRTL ? 'القروض العقارية' : 'Home Loans', icon: Home },
      ]
    },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'py-3 bg-white/85 backdrop-blur-2xl border-b border-slate-200/80 shadow-lg shadow-slate-900/5' : 'py-5 bg-white/70 backdrop-blur-xl border-b border-transparent'
      }`}
    >
      <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-opacity duration-700 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="logo-dark"><img src="/arec-logo.png" alt="AREC" className="h-10 md:h-12 w-auto transition-transform duration-500 group-hover:scale-105" /></div>
          <div className="hidden md:block">
            <span className="text-slate-900 font-bold text-lg tracking-wide block leading-tight">{isRTL ? 'أكشن للعقارات' : 'Action Real Estate'}</span>
            <span className="text-blue-600/50 text-[10px] tracking-[0.3em] uppercase">{isRTL ? 'AREC' : 'KUWAIT'}</span>
          </div>
        </Link>

        {/* Desktop Mega Menu */}
        <div className="hidden xl:flex items-center gap-1">
          {megaMenus.map((menu) => (
            <div key={menu.key} className="relative" onMouseEnter={() => handleMouseEnter(menu.key)} onMouseLeave={handleMouseLeave}>
              <button className={`relative px-4 py-2.5 text-sm font-medium transition-all duration-500 rounded-full flex items-center gap-1.5 ${
                activeDropdown === menu.key ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
              }`}>
                {activeDropdown === menu.key && (
                  <motion.div layoutId="navbar-active" className="absolute inset-0 bg-blue-50 border border-blue-200/50 rounded-full" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                )}
                <span className="relative z-10">{menu.label}</span>
                <ChevronDown className={`relative z-10 w-3.5 h-3.5 transition-transform duration-300 ${activeDropdown === menu.key ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {activeDropdown === menu.key && (
                  <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 right-0 min-w-[260px] bg-white/95 backdrop-blur-2xl border-gradient rounded-2xl shadow-2xl shadow-blue-500/10 overflow-hidden"
                  >
                    <div className="p-2">
                      {menu.items.map((item) => (
                        <Link key={item.to} to={item.to} className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 group">
                          <item.icon className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                          <span className="text-sm font-medium">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <Link to="/contact" className={`relative px-4 py-2.5 text-sm font-medium transition-all duration-500 rounded-full ${isActive('/contact') ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'}`}>
            {isActive('/contact') && <motion.div layoutId="navbar-active" className="absolute inset-0 bg-blue-50 border border-blue-200/50 rounded-full" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
            <span className="relative z-10">{isRTL ? 'تواصل' : 'Contact'}</span>
          </Link>
        </div>

        {/* CTA + Language Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          <button onClick={toggleLanguage} data-no-translate className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-sm font-medium hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all duration-300">
            <Globe size={14} /><span>{isRTL ? 'EN' : 'عربي'}</span>
          </button>
          <Link to="/login" className="px-5 py-2.5 rounded-full border border-blue-500/30 text-blue-600 text-sm font-bold hover:bg-blue-50 transition-all duration-300">
            {isRTL ? 'دخول' : 'Login'}
          </Link>
          <Link to="/contact" className="group relative px-7 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-bold overflow-hidden transition-all duration-500 hover:shadow-lg hover:shadow-blue-500/20">
            <span className="relative z-10 flex items-center gap-2"><Phone className="w-3.5 h-3.5" />{isRTL ? 'تواصل معنا' : 'Contact Us'}</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden text-slate-600 hover:text-blue-600 transition-colors p-2">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4 }}
            className="xl:hidden bg-white/95 backdrop-blur-2xl border-t border-slate-200 overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="py-6 px-6 space-y-1">
              {megaMenus.map((menu, mi) => (
                <motion.div key={menu.key} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: mi * 0.05 }}>
                  <p className="text-blue-600/50 text-xs font-bold tracking-[0.2em] uppercase px-4 pt-4 pb-2">{menu.label}</p>
                  {menu.items.map((item, ii) => (
                    <Link key={item.to} to={item.to} onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 py-3 px-4 rounded-xl text-base transition-all duration-300 ${isActive(item.to) ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                    >
                      <item.icon className="w-4 h-4 text-slate-400" />
                      {item.label}
                    </Link>
                  ))}
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="pt-4 flex gap-3">
                <button onClick={toggleLanguage} data-no-translate className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-100 border border-slate-200 rounded-xl text-sm font-medium text-slate-600">
                  <Globe size={14} />{isRTL ? 'English' : 'عربي'}
                </button>
                <Link to="/login" onClick={() => setIsOpen(false)} className="flex-1 text-center py-3 border border-blue-500/30 text-blue-600 rounded-xl text-sm font-bold">
                  {isRTL ? 'دخول' : 'Login'}
                </Link>
                <Link to="/contact" onClick={() => setIsOpen(false)} className="flex-1 text-center py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-sm font-bold">
                  {isRTL ? 'تواصل' : 'Contact'}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
