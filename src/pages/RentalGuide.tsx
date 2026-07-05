import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Link } from 'react-router-dom'

export default function RentalGuide() {
  const { t } = useTranslation()
  const steps = [
    { title: 'حدد متطلباتك', desc: 'حدد الميزانية والموقع المطلوب والمساحة ونوع العقار (شقة، فيلا، مكتب).', icon: '📝' },
    { title: 'ابحث واستكشف', desc: 'تصفح قوائم الإيجار المتاحة واستخدم الفلاتر المتقدمة لتضييق الخيارات.', icon: '🔍' },
    { title: 'عاين العقار', desc: 'قم بمعاينة العقار للتأكد من حالته ومطابقته لمتطلباتك.', icon: '🏠' },
    { title: 'تفاوض على الشروط', desc: 'تفاوض على سعر الإيجار ومدة العقد وشروط التجديد.', icon: '🤝' },
    { title: 'توقيع العقد', desc: 'توقيع عقد الإيجار الرسمي ودفع التأمين والمستحقات الأولية.', icon: '📋' },
    { title: 'استلم مفتاحك', desc: 'استلام مفتاح العقار والبدء في الاستمتاع بمنزلك الجديد.', icon: '🔑' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.rentalguide')} | Action Real Estate</title>
        <meta name="description" content="دليلك الشامل لاستئجار عقار في الكويت" />
      </Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">دليل الإيجار</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">دليل <span className="text-gold">استئجار</span> عقار</h1>
            <p className="text-slate-500 text-lg max-w-3xl">كل ما تحتاج معرفته لاستئجار عقارك المثالي</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-6">
            {steps.map((s, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div whileHover={{ x: -5 }} className="flex gap-6 p-6 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500">
                  <div className="flex-shrink-0"><div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center text-2xl">{s.icon}</div></div>
                  <div>
                    <span className="text-blue-600 font-bold text-sm mb-2 block">الخطوة {i + 1}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-12 p-8 rounded-2xl glass-card text-center border-blue-200">
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">ابحث عن عقارك للإيجار</h3>
              <Link to="/properties" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">تصفح عقارات الإيجار</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
