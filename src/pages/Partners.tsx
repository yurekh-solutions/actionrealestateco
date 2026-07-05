import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { ExternalLink } from 'lucide-react'

export default function Partners() {
  const { t } = useTranslation()
  const partners = [
    { name: 'شركة الخليج للتطوير', sector: 'تطوير عقاري', img: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=300&q=80' },
    { name: 'بنك الكويت الدولي', sector: 'تمويل عقاري', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=80' },
    { name: 'شركة البناء المتقدم', sector: 'مقاولات', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&q=80' },
    { name: 'مكتب التصميم المعماري', sector: 'تصميم معماري', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=300&q=80' },
    { name: 'شركة التأمين الخليجية', sector: 'تأمين', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&q=80' },
    { name: 'مكتب المحاماة الراشد', sector: 'خدمات قانونية', img: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&q=80' },
    { name: 'شركة إدارة المرافق', sector: 'إدارة مرافق', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=300&q=80' },
    { name: 'مركز التقييم العقاري', sector: 'تقييم', img: 'https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=300&q=80' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.partners')} | Action Real Estate</title>
        <meta name="description" content="شركاء النجاح في شركة أكشن للعقارات" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">شركاؤنا</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              شركاء <span className="text-gold">النجاح</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">نتعاون مع أفضل الشركات لتقديم خدمات متميزة لعملائنا</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -8 }} className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300/30 transition-all duration-500 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-slate-50 overflow-hidden mx-auto mb-5 flex items-center justify-center">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{p.name}</h3>
                  <p className="text-blue-600/70 text-sm mb-4">{p.sector}</p>
                  <button className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" /> زيارة الموقع
                  </button>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
