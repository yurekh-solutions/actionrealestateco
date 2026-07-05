import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Calendar, MapPin, Star, Users } from 'lucide-react'

export default function ShortTermRental() {
  const { t } = useTranslation()
  const rentals = [
    { title: 'شقة مفروشة فاخرة', location: 'السالمية', price: '45 د.ك/ليلة', rating: 4.9, guests: 4, beds: 2, img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80' },
    { title: 'فيلا مع مسبح', location: 'الرميثية', price: '120 د.ك/ليلة', rating: 5.0, guests: 8, beds: 4, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80' },
    { title: 'شقة بإطلالة بحرية', location: 'شرق', price: '65 د.ك/ليلة', rating: 4.8, guests: 3, beds: 1, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80' },
    { title: 'بنتهاوس فاخر', location: 'حولي', price: '85 د.ك/ليلة', rating: 4.7, guests: 6, beds: 3, img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80' },
    { title: 'استوديو عصري', location: 'الجابرية', price: '30 د.ك/ليلة', rating: 4.6, guests: 2, beds: 1, img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80' },
    { title: 'شقة عائلية واسعة', location: 'السالمية', price: '70 د.ك/ليلة', rating: 4.9, guests: 6, beds: 3, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80' },
  ]

  return (
    <>
      <Helmet><title>الإيجارات قصيرة المدى | أكشن للعقارات</title><meta name="description" content="عقارات مفروشة للإيجار اليومي والأسبوعي والشهري" /></Helmet>
      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">إيجارات قصيرة المدى</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">إقامات <span className="text-gold">مفروشة</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">عقارات مفروشة للإيجار اليومي والأسبوعي والشهري</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentals.map((r, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={r.img} alt={r.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-black text-xs font-bold flex items-center gap-1"><Star className="w-3 h-3 fill-current" />{r.rating}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{r.title}</h3>
                    <div className="flex items-center gap-4 text-slate-500 text-sm mb-4">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{r.location}</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{r.guests} ضيوف</span>
                      <span>{r.beds} غرف</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-blue-600 font-bold">{r.price}</p>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-lg text-xs font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">احجز الآن</button>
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
