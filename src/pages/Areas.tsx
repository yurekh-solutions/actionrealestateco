import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { MapPin, Building2 } from 'lucide-react'

export default function Areas() {
  const { t } = useTranslation()
  const areas = [
    { name: 'السالمية', properties: 45, img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80' },
    { name: 'حولي', properties: 38, img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80' },
    { name: 'شرق', properties: 52, img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80' },
    { name: 'المسيلة', properties: 28, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80' },
    { name: 'بيان', properties: 35, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80' },
    { name: 'حطين', properties: 30, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80' },
    { name: 'الجابرية', properties: 25, img: 'https://images.unsplash.com/photo-1600566753190-58f6a4a6ae?w=800&q=80' },
    { name: 'الفروانية', properties: 42, img: 'https://images.unsplash.com/photo-1600585154526-990dced4e0d4?w=800&q=80' },
    { name: 'الأحمدي', properties: 20, img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.areas')} | Action Real Estate</title>
        <meta name="description" content="استكشف العقارات حسب المنطقة" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">المناطق</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              استكشف <span className="text-gold">المناطق</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {areas.map((area) => (
              <StaggerItem key={area.name}>
                <Link to={`/areas/${area.name}`}>
                  <motion.div whileHover={{ y: -8 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-700">
                    <div className="relative h-64 overflow-hidden">
                      <img src={area.img} alt={area.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-2xl font-bold text-white mb-2">{area.name}</h3>
                        <div className="flex items-center gap-2 text-blue-400 text-sm">
                          <Building2 className="w-4 h-4" />
                          <span>{area.properties} عقار</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
