import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Play, Maximize2, Home, MapPin } from 'lucide-react'

export default function VirtualTour() {
  const { t } = useTranslation()
  const tours = [
    { title: 'فيلا فاخرة في السالمية', beds: 5, baths: 4, area: 450, price: '650,000 د.ك', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', location: 'السالمية' },
    { title: 'شقة بانورامية في شرق', beds: 3, baths: 2, area: 200, price: '280,000 د.ك', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', location: 'شرق' },
    { title: 'بنتهاوس بإطلالة بحرية', beds: 4, baths: 3, area: 320, price: '520,000 د.ك', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', location: 'القبلة' },
    { title: 'مكتب تجاري في حولي', beds: 0, baths: 2, area: 180, price: '350,000 د.ك', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80', location: 'حولي' },
    { title: 'شقة عائلية في الجابرية', beds: 3, baths: 2, area: 160, price: '195,000 د.ك', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80', location: 'الجابرية' },
    { title: 'فيلا حديثة في الرميثية', beds: 6, baths: 5, area: 550, price: '850,000 د.ك', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', location: 'الرميثية' },
  ]

  return (
    <>
      <Helmet>
        <title>جولات افتراضية | أكشن للعقارات</title>
        <meta name="description" content="جولات عقارية افتراضية ثلاثية الأبعاد" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">جولات افتراضية</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              اكتشف العقار <span className="text-gold">من منزلك</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">جولات افتراضية غامرة تتيح لك استكشاف العقارات بتقنية 360°</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((t, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-56 overflow-hidden">
                    <img src={t.img} alt={t.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                        className="w-16 h-16 rounded-full bg-blue-500/90 flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Play className="w-7 h-7 text-white mr-[-2px]" />
                      </motion.button>
                    </div>
                    <div className="absolute bottom-4 right-4 flex items-center gap-2 text-white/80 text-xs">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>جولة 360°</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{t.title}</h3>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                      <MapPin className="w-3.5 h-3.5" />{t.location}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-slate-400 text-xs">
                        {t.beds > 0 && <span>{t.beds} غرف</span>}
                        <span>{t.baths} حمام</span>
                        <span>{t.area} م²</span>
                      </div>
                      <p className="text-blue-600 font-bold text-sm">{t.price}</p>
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
