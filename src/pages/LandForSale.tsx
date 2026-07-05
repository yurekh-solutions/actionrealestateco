import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { MapPin, Maximize2, DollarSign, FileText, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LandForSale() {
  const { t } = useTranslation()
  const lands = [
    { title: 'أرض سكنية في صباح السالم', price: '250,000 د.ك', area: 600, location: 'صباح السالم', zone: 'سكني أ', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80' },
    { title: 'أرض تجارية في الشويخ', price: '800,000 د.ك', area: 1000, location: 'الشويخ', zone: 'تجاري', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80' },
    { title: 'أرض استثمارية في جنوب السرة', price: '350,000 د.ك', area: 800, location: 'جنوب السرة', zone: 'استثماري', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80' },
    { title: 'أرض سكنية في غرب عبدالله السالم', price: '420,000 د.ك', area: 500, location: 'عبدالله السالم', zone: 'سكني ب', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80' },
    { title: 'أرض صناعية في أمغرة', price: '600,000 د.ك', area: 2000, location: 'أمغرة', zone: 'صناعي', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80' },
    { title: 'أرض سكنية في صباح الناصر', price: '280,000 د.ك', area: 650, location: 'صباح الناصر', zone: 'سكني أ', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.landforsale')} | Action Real Estate</title>
        <meta name="description" content="أراضي سكنية وتجارية واستثمارية للبيع في الكويت" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">أراضي للبيع</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              أراضي <span className="text-gold">مميزة</span> للبيع
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">أراضي سكنية وتجارية في أفضل مواقع الكويت</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lands.map((l, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={l.img} alt={l.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/90 text-white text-xs font-bold">{l.zone}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{l.title}</h3>
                    <div className="flex items-center gap-4 text-slate-500 text-sm mb-4">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{l.location}</span>
                      <span className="flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5" />{l.area} م²</span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-blue-600 font-bold text-lg">{l.price}</p>
                      <span className="text-slate-400 text-xs">{Math.round(parseInt(l.price.replace(/[^\d]/g, '')) / l.area)} د.ك/م²</span>
                    </div>
                    <Link to="/contact" className="block text-center py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                      استفسر الآن
                    </Link>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
