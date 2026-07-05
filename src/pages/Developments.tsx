import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Calendar, MapPin, Building, CheckCircle2 } from 'lucide-react'

export default function Developments() {
  const { t } = useTranslation()
  const developments = [
    { name: 'أبراج السالمية', location: 'السالمية', units: 120, completion: '2027', status: 'قيد البناء', progress: 65, img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', features: ['مسبح', 'صالة رياضية', 'مواقف تحت الأرض', 'حديقة'] },
    { name: 'فلل الشرق', location: 'شرق', units: 24, completion: '2026', status: 'اكتمل 80%', progress: 80, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', features: ['مسبح خاص', 'حديقة', 'غرفة خادمة', 'مصعد'] },
    { name: 'مجمع حولي التجاري', location: 'حولي', units: 45, completion: '2028', status: 'قيد الإنشاء', progress: 35, img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80', features: ['محلات تجارية', 'مكاتب', 'مطاعم', 'مواقف'] },
    { name: 'قصر الرميثية', location: 'الرميثية', units: 16, completion: '2026', status: 'قيد البناء', progress: 55, img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', features: ['تصميم فاخر', 'مسبح', 'حديقة خاصة', 'مصعد'] },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.developments')} | Action Real Estate</title>
        <meta name="description" content="مشاريعنا التطويرية الحالية والقادمة" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">المشاريع التطويرية</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              مشاريعنا <span className="text-gold">التطويرية</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">مشاريع عقارية متميزة بأعلى معايير الجودة</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="space-y-10">
            {developments.map((d, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -3 }} className="rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="grid md:grid-cols-2">
                    <div className="relative h-64 md:h-auto overflow-hidden">
                      <img src={d.img} alt={d.name} className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-bold">{d.status}</div>
                    </div>
                    <div className="p-8">
                      <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">{d.name}</h3>
                      <div className="flex items-center gap-4 text-slate-500 text-sm mb-6">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{d.location}</span>
                        <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5" />{d.units} وحدة</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{d.completion}</span>
                      </div>
                      <div className="mb-6">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-600">نسبة الإنجاز</span>
                          <span className="text-blue-600 font-bold">{d.progress}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-1000" style={{ width: `${d.progress}%` }} />
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {d.features.map((f, fi) => (
                          <span key={fi} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-blue-600/50" />{f}
                          </span>
                        ))}
                      </div>
                      <button className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                        احجز الآن
                      </button>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
