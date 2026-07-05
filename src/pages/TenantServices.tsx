import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Search, Home, FileText, Wrench, Shield, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function TenantServices() {
  const { t } = useTranslation()
  const services = [
    { icon: Search, title: 'ابحث عن عقار', desc: 'تصفح مئات العقارات المتاحة للإيجار مع فلاتر بحث متقدمة' },
    { icon: Home, title: 'معاينة العقار', desc: 'احجز معاينة مجانية في الوقت المناسب لك مع مستشار متخصص' },
    { icon: FileText, title: 'عقد إيجار شفاف', desc: 'عقود إيجار واضحة ومحمية قانونياً مع شروط عادلة' },
    { icon: Wrench, title: 'صيانة مجانية', desc: 'خدمات صيانة شاملة خلال فترة الإيجار على حساب المالك' },
    { icon: Shield, title: 'حماية المستأجر', desc: 'حقوقك محمية بالكامل وفق قوانين الإيجار الكويتية' },
    { icon: Phone, title: 'دعم مستمر', desc: 'فريق دعم متاح لمساعدتك في أي مشكلة خلال فترة إقامتك' },
  ]

  return (
    <>
      <Helmet><title>{t('nav.tenantservices')} | Action Real Estate</title><meta name="description" content="خدمات متكاملة للمستأجرين" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدمات المستأجرين</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">خدمات <span className="text-gold">المستأجرين</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">نوفر لك تجربة إيجار سلسة ومريحة</p>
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
          <Reveal delay={0.3}>
            <div className="mt-12 text-center">
              <Link to="/properties" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">تصفح عقارات الإيجار</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
