import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SellingGuide() {
  const { t } = useTranslation()
  const steps = [
    { title: 'تقييم عقارك', desc: 'نرسل مقيّم متخصص لتحديد القيمة السوقية العادلة لعقارك بناءً على الموقع والحالة وأسعار السوق.', icon: '💎' },
    { title: 'خطة تسويقية', desc: 'نضع خطة تسويقية شاملة تشمل التصوير الاحترافي والجولات الافتراضية والإعلانات المستهدفة.', icon: '📋' },
    { title: 'التسويق والعرض', desc: 'نعرض عقارك على منصتنا وقاعدة مستثمرينا مع حملات تسويقية مكثفة.', icon: '📢' },
    { title: 'إدارة المعاينات', desc: 'نرتب المعاينات مع المشترين المحتملين ونتابع كل مهتم بشكل احترافي.', icon: '🏠' },
    { title: 'التفاوض', desc: 'فريقنا يتفاوض نيابة عنك للحصول على أفضل سعر وشروط مناسبة.', icon: '🤝' },
    { title: 'الإجراءات القانونية', desc: 'نتولى جميع الإجراءات القانونية والتسجيلية لضمان نقل ملكية آمن وسليم.', icon: '⚖️' },
  ]

  return (
    <>
      <Helmet>
        <title>دليل بيع العقارات | أكشن للعقارات</title>
        <meta name="description" content="دليلك الشامل لبيع عقارك بأفضل سعر" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">دليل البائع</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              دليل <span className="text-gold">بيع</span> عقارك
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">بع عقارك بأعلى سعر وفي أقل وقت</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-6">
            {steps.map((s, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div whileHover={{ x: -5 }} className="flex gap-6 p-6 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center text-2xl">{s.icon}</div>
                  </div>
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
            <div className="mt-12 p-8 rounded-2xl glass-card text-center border-slate-200">
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">هل أنت مستعد للبيع؟</h3>
              <p className="text-slate-500 mb-6">احصل على تقييم مجاني لعقارك الآن</p>
              <Link to="/contact" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                احصل على تقييم مجاني
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
