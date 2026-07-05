import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Scale, FileCheck, Shield, Users, BookOpen, AlertTriangle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LegalServices() {
  const { t } = useTranslation()
  const services = [
    { icon: Scale, title: 'مراجعة العقود', desc: 'مراجعة شاملة لجميع عقود البيع والإيجار قبل التوقيع' },
    { icon: FileCheck, title: 'إعداد العقود', desc: 'صياغة عقود قانونية محمية ومعتمدة' },
    { icon: Shield, title: 'حماية الملكية', desc: 'التحقق من سجل الملكية والتأكد من خلوها من أي نزاعات' },
    { icon: Users, title: 'حل النزاعات', desc: 'وساطة قانونية وحلول للنزاعات العقارية' },
    { icon: BookOpen, title: 'الاستشارات', desc: 'استشارات قانونية متخصصة في القانون العقاري الكويتي' },
    { icon: AlertTriangle, title: 'التقاضي', desc: 'تمثيل قانوني أمام المحاكم في القضايا العقارية' },
  ]

  return (
    <>
      <Helmet><title>{t('nav.legalservices')} | Action Real Estate</title><meta name="description" content="خدمات قانونية عقارية شاملة" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1589998059171-988d887df646?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1589998059171-988d887df646?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">الخدمات القانونية</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">الخدمات <span className="text-gold">القانونية</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">فريق قانوني متخصص يحمي حقوقك</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mx-auto mb-5"><s.icon className="w-7 h-7 text-blue-600" /></div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{s.title}</h3>
                  <p className="text-slate-500 text-sm">{s.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}><div className="mt-12 text-center"><Link to="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">استشارة قانونية مجانية</Link></div></Reveal>
        </div>
      </section>
    </>
  )
}
