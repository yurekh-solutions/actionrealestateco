import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { TrendingUp, Users, FileText, Wrench, DollarSign, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LandlordServices() {
  const { t } = useTranslation()
  const services = [
    { icon: TrendingUp, title: 'تعظيم العائد', desc: 'نساعدك في تحديد أفضل سعر إيجار وتحقيق أعلى عائد على عقارك' },
    { icon: Users, title: 'اختيار المستأجرين', desc: 'نتحقق من خلفية المستأجرين الماليين ونختار الأفضل لعقارك' },
    { icon: FileText, title: 'إدارة العقود', desc: 'إعداد وإدارة عقود الإيجار بشكل قانوني محكم' },
    { icon: Wrench, title: 'الصيانة والإصلاح', desc: 'شبكة صيانة واسعة للحفاظ على عقارك في أفضل حالة' },
    { icon: DollarSign, title: 'تحصيل الإيجارات', desc: 'تحصيل شهري منتظم مع تقارير مالية مفصلة' },
    { icon: Shield, title: 'حماية المالك', desc: 'تأمين شامل على الممتلكات وحماية قانونية كاملة' },
  ]

  const stats = [
    { value: '98%', label: 'نسبة الإشغال' },
    { value: '+15%', label: 'زيادة في العائد' },
    { value: '500+', label: 'مالك يثق بنا' },
    { value: '24/7', label: 'إدارة مستمرة' },
  ]

  return (
    <>
      <Helmet><title>خدمات المالكين | أكشن للعقارات</title><meta name="description" content="خدمات متكاملة لأصحاب العقارات" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدمات المالكين</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">خدمات <span className="text-gold">المالكين</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">نعتني بعقارك كما لو كان ملكنا</p>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl glass-card text-center"><p className="text-3xl font-bold text-gold mb-1">{s.value}</p><p className="text-slate-500 text-sm">{s.label}</p></div>
              </Reveal>
            ))}
          </div>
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
              <Link to="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">سجّل عقارك الآن</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
