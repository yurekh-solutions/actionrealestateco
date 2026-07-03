import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Building2, TrendingUp, Handshake, Wrench, LineChart, Briefcase, ArrowLeft, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Services() {
  const services = [
    { icon: Building2, title: 'تطوير عقاري', desc: 'تطوير مشاريع عقارية مبتكرة بأعلى معايير الجودة والتصميم الحديث.', features: ['تصميم معماري حديث', 'معايير بناء عالمية', 'إشراف هندسي متكامل'] },
    { icon: TrendingUp, title: 'استثمار عقاري', desc: 'فرص استثمارية مدروسة مع عوائد مجزية في السوق العقاري الكويتي.', features: ['دراسات جدوى شاملة', 'تحليل السوق', 'عوائد مجزية'] },
    { icon: Handshake, title: 'بيع وشراء', desc: 'خدمات وسيطة عقارية احترافية لضمان أفضل الصفقات.', features: ['تقييم عادل', 'تفاوض احترافي', 'إتمام الصفقات'] },
    { icon: Wrench, title: 'إدارة أملاك', desc: 'إدارة شاملة للعقارات وصيانتها بأحدث الأنظمة والتقنيات.', features: ['صيانة دورية', 'إدارة المستأجرين', 'تقارير شهرية'] },
    { icon: LineChart, title: 'تقييم عقاري', desc: 'تقييم دقيق واحترافي للعقارات بناءً على دراسات سوقية شاملة.', features: ['تقارير مفصلة', 'مقيّمين معتمدين', 'تحليل مقارن'] },
    { icon: Briefcase, title: 'استشارات عقارية', desc: 'استشارات متخصصة من فريق خبراء لمساعدتكم في قراراتكم.', features: ['استشارة أولية مجانية', 'خطط مخصصة', 'متابعة مستمرة'] },
  ]

  return (
    <>
      <Helmet>
        <title>خدماتنا | أكشن للعقارات</title>
        <meta name="description" content="خدمات عقارية شاملة تشمل التطوير والاستثمار والبيع والشراء وإدارة الأملاك." />
      </Helmet>

      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80" alt="خدماتنا" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدماتنا</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              حلول عقارية <span className="text-gold">متكاملة</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl leading-relaxed">
              نقدم مجموعة شاملة من الخدمات العقارية المصممة لتلبية جميع احتياجاتكم
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 h-full">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-8 group-hover:bg-blue-100 transition-colors duration-500">
                    <s.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{s.title}</h3>
                  <p className="text-slate-500 leading-relaxed mb-6">{s.desc}</p>
                  <div className="space-y-2 mb-6">
                    {s.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-blue-600/60 shrink-0" />
                        <span className="text-slate-500 text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors group/link">
                    <span>تواصل للاستفسار</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover/link:-translate-x-1" />
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              هل تحتاج خدمة <span className="text-gold">مخصصة؟</span>
            </h2>
            <p className="text-slate-500 text-lg mb-10">تواصل معنا وسنصمم حلاً عقارياً يناسب احتياجاتك</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full text-base font-bold transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30">
              <span>تواصل معنا الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
