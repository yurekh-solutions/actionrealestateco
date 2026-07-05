import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Building2, MapPin, Maximize2, DollarSign, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Commercial() {
  const { t } = useTranslation()
  const properties = [
    { title: 'مكتب فاخر في أبراج الكويت', price: '450,000 د.ك', area: 250, location: 'شرق', type: 'مكتب', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80' },
    { title: 'محل تجاري في مجمع تجاري', price: '280,000 د.ك', area: 120, location: 'حولي', type: 'محل', img: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80' },
    { title: 'مستودع في المنطقة الحرة', price: '380,000 د.ك', area: 500, location: 'الشويخ', type: 'مستودع', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&q=80' },
    { title: 'معرض تجاري على شارع رئيسي', price: '650,000 د.ك', area: 300, location: 'السالمية', type: 'معرض', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80' },
    { title: 'مطعم جاهز للتشغيل', price: '180,000 د.ك', area: 150, location: 'الشعب', type: 'مطعم', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80' },
    { title: 'عيادة طبية مجهزة', price: '220,000 د.ك', area: 180, location: 'الجابرية', type: 'عيادة', img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.commercial')} | Action Real Estate</title>
        <meta name="description" content="عقارات تجارية للبيع والإيجار في أفضل مواقع الكويت" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">العقارات التجارية</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              عقارات <span className="text-gold">تجارية</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">أفضل المواقع التجارية لاستثمارك</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-bold">{p.type}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
                    <div className="flex items-center gap-3 text-slate-500 text-sm mb-4">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{p.location}</span>
                      <span className="flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5" />{p.area} م²</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-blue-600 font-bold">{p.price}</p>
                      <Link to={`/properties/${i + 1}`} className="text-blue-600 text-sm hover:underline">التفاصيل ←</Link>
                    </div>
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
