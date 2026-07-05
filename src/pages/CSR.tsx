import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Heart, Leaf, Users, Globe } from 'lucide-react'

export default function CSR() {
  const { t } = useTranslation()
  const initiatives = [
    { icon: Leaf, title: 'الاستدامة البيئية', desc: 'نلتزم بممارسات بناء مستدامة وصديقة للبيئة في جميع مشاريعنا' },
    { icon: Users, title: 'دعم المجتمع', desc: 'نساهم في تطوير المجتمعات المحلية من خلال مبادرات متنوعة' },
    { icon: Heart, title: 'المسؤولية الاجتماعية', desc: 'ندعم البرامج الاجتماعية والخيرية في دولة الكويت' },
    { icon: Globe, title: 'التنمية المستدامة', desc: 'نعمل على تحقيق أهداف التنمية المستدامة في قطاع العقارات' },
  ]

  return (
    <>
      <Helmet>
        <title>المسؤولية الاجتماعية | أكشن للعقارات</title>
        <meta name="description" content="مبادرات المسؤولية الاجتماعية لشركة أكشن للعقارات" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">المسؤولية الاجتماعية</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              نبني <span className="text-gold">مستقبلاً أفضل</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {initiatives.map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-10 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300/30 transition-all duration-500">
                  <item.icon className="w-12 h-12 text-blue-600 mb-6" />
                  <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
