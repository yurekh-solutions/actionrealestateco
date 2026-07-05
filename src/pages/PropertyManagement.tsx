import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Key, Wrench, FileText, DollarSign, Users, Shield, BarChart3, Clock } from 'lucide-react'

export default function PropertyManagement() {
  const { t } = useTranslation()
  const services = [
    { icon: Key, title: 'إدارة الإيجارات', desc: 'إدارة كاملة لعقود الإيجار وتحصيل المستحقات' },
    { icon: Wrench, title: 'الصيانة الدورية', desc: 'صيانة شاملة وطارئة على مدار الساعة' },
    { icon: DollarSign, title: 'تحصيل الإيجارات', desc: 'تحصيل شهري منتظم مع تقارير مالية مفصلة' },
    { icon: Users, title: 'إدارة المستأجرين', desc: 'اختيار مستأجرين موثوقين ومتابعة التزاماتهم' },
    { icon: FileText, title: 'التقارير المالية', desc: 'تقارير شهرية وربعية شاملة عن أداء عقارك' },
    { icon: Shield, title: 'التأمين', desc: 'تأمين شامل على الممتلكات ضد جميع المخاطر' },
    { icon: BarChart3, title: 'تحليل الأداء', desc: 'تحليل مستمر لعائد الاستثمار وتوصيات التحسين' },
    { icon: Clock, title: 'دعم 24/7', desc: 'فريق دعم متاح على مدار الساعة لجميع الحالات' },
  ]

  const stats = [
    { value: '500+', label: 'عقار تحت الإدارة' },
    { value: '98%', label: 'نسبة الرضا' },
    { value: '24/7', label: 'دعم متواصل' },
    { value: '15%', label: 'زيادة متوسطة في العائد' },
  ]

  return (
    <>
      <Helmet>
        <title>إدارة الأملاك | أكشن للعقارات</title>
        <meta name="description" content="خدمات إدارة أملاك احترافية تعظم عوائدك" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">إدارة الأملاك</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              إدارة <span className="text-gold">احترافية</span> لأملاكك
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">نعتني بعقاراتك كما لو كانت ملكنا</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl glass-card text-center">
                  <p className="text-3xl font-bold text-gold mb-1">{s.value}</p>
                  <p className="text-slate-500 text-sm">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="gold-line" />
            <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدماتنا</span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div whileHover={{ y: -5 }} className="p-6 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mx-auto mb-4">
                    <s.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm">{s.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
