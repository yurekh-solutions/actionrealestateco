import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Palette, Sofa, Lightbulb, Bath, ArrowLeft } from 'lucide-react'

export default function InteriorDesign() {
  const { t } = useTranslation()
  const styles = [
    { title: 'تصميم عصري حديث', desc: 'خطوط نظيفة وألوان محايدة مع لمسات معدنية', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80', icon: Lightbulb },
    { title: 'تصميم كلاسيكي فاخر', desc: 'أقمشة غنية وأثاث خشبي منحوت', img: 'https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=600&q=80', icon: Sofa },
    { title: 'تصميم عربي تقليدي', desc: 'مجالس عربية وزخارف إسلامية أنيقة', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80', icon: Palette },
    { title: 'تصميم حمامات فاخرة', desc: 'رخام طبيعي وإضاءة محيطية هادئة', img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80', icon: Bath },
  ]

  return (
    <>
      <Helmet><title>{t('nav.interiordesign')} | Action Real Estate</title><meta name="description" content="خدمات تصميم داخلي احترافية" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">التصميم الداخلي</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">التصميم <span className="text-gold">الداخلي</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">حوّل عقارك إلى تحفة فنية</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {styles.map((s, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-56 overflow-hidden"><img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" /></div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3"><s.icon className="w-6 h-6 text-blue-600" /><h3 className="text-xl font-bold text-slate-900">{s.title}</h3></div>
                    <p className="text-slate-500">{s.desc}</p>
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
