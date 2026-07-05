import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { MapPin, Star, Building, TreePine, GraduationCap, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NeighborhoodGuide() {
  const { t } = useTranslation()
  const areas = [
    { name: 'السالمية', rating: 4.8, vibe: 'حيوي وتجاري', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80', highlights: ['كورنيش بحري', 'مراكز تسوق', 'مطاعم عالمية'] },
    { name: 'حولي', rating: 4.6, vibe: 'تجاري وسكني', img: 'https://images.unsplash.com/photo-1518684079-3c830d168ffd?w=600&q=80', highlights: ['أسواق شعبية', 'مستشفيات', 'مدارس'] },
    { name: 'شرق', rating: 4.9, vibe: 'فاخر وسياحي', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80', highlights: ['أبراج فاخرة', 'فنادق 5 نجوم', 'مطاعم راقية'] },
    { name: 'الجابرية', rating: 4.5, vibe: 'سكني هادئ', img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=600&q=80', highlights: ['جامعة الكويت', 'حدائق', 'مقاهي'] },
    { name: 'الرميثية', rating: 4.7, vibe: 'سكني عائلي', img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=600&q=80', highlights: ['فلل واسعة', 'مدارس متميزة', 'هدوء'] },
    { name: 'الشويخ', rating: 4.4, vibe: 'صناعي وتجاري', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80', highlights: ['منطقة حرة', 'ميناء', 'مستودعات'] },
  ]

  return (
    <>
      <Helmet><title>{t('nav.neighborhoodguide')} | Action Real Estate</title><meta name="description" content="تعرف على أحياء ومناطق الكويت" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">دليل الأحياء</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">دليل <span className="text-gold">الأحياء</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">اكتشف أفضل المناطق في الكويت</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {areas.map((a) => (
              <StaggerItem key={a.name}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden"><img src={a.img} alt={a.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /><div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-black text-xs font-bold flex items-center gap-1"><Star className="w-3 h-3 fill-current" />{a.rating}</div><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" /></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{a.name}</h3>
                    <p className="text-blue-600/70 text-sm mb-3">{a.vibe}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {a.highlights.map((h, i) => (<span key={i} className="px-2 py-1 rounded-full bg-slate-100 text-slate-500 text-xs">{h}</span>))}
                    </div>
                    <Link to={`/areas/${a.name}`} className="text-blue-600 text-sm hover:underline">استكشف المنطقة ←</Link>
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
