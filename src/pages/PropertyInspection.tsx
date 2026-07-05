import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { ClipboardCheck, Search, AlertTriangle, Camera, FileText, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PropertyInspection() {
  const { t } = useTranslation()
  const checks = [
    { icon: Search, title: 'الفحص البصري', desc: 'فحص شامل للجدران والأسقف والأرضيات والنوافذ' },
    { icon: ClipboardCheck, title: 'فحص الأنظمة', desc: 'اختبار أنظمة الكهرباء والسباكة والتكييف' },
    { icon: AlertTriangle, title: 'كشف العيوب', desc: 'تحديد أي عيوب هيكلية أو مشاكل خفية' },
    { icon: Camera, title: 'توثيق مصور', desc: 'تقرير مصور شامل عن حالة العقار' },
    { icon: FileText, title: 'تقرير مفصل', desc: 'تقرير احترافي بتوصيات الإصلاح والتقدير' },
    { icon: Shield, title: 'ضمان الفحص', desc: 'ضمان على نتائج الفحص لمدة 30 يوم' },
  ]

  return (
    <>
      <Helmet><title>فحص العقارات | أكشن للعقارات</title><meta name="description" content="خدمات فحص عقاري احترافية قبل الشراء" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">فحص العقارات</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">فحص <span className="text-gold">العقارات</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">تأكد من حالة عقارك قبل الشراء</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {checks.map((c, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mx-auto mb-5"><c.icon className="w-7 h-7 text-blue-600" /></div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{c.title}</h3>
                  <p className="text-slate-500 text-sm">{c.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}><div className="mt-12 text-center"><Link to="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">احجز فحص عقارك</Link></div></Reveal>
        </div>
      </section>
    </>
  )
}
