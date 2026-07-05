import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Briefcase, MapPin, Clock, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Careers() {
  const { t } = useTranslation()
  const jobs = [
    { title: 'مدير مبيعات عقارية', location: 'الكويت', type: 'دوام كامل', department: 'المبيعات' },
    { title: 'مستشار عقاري', location: 'السالمية', type: 'دوام كامل', department: 'الاستشارات' },
    { title: 'مهندس معماري', location: 'الكويت', type: 'دوام كامل', department: 'التطوير' },
    { title: 'مدير تسويق رقمي', location: 'حولي', type: 'دوام كامل', department: 'التسويق' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.careers')} | Action Real Estate</title>
        <meta name="description" content="Join Action Real Estate team" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">الوظائف</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              انضم إلى <span className="text-gold">فريقنا</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">نبحث عن المواهب المتميزة للانضمام إلى عائلتنا</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -3 }} className="p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{job.title}</h3>
                      <div className="flex items-center gap-4 text-slate-500 text-sm">
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{job.type}</span>
                        <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" />{job.department}</span>
                      </div>
                    </div>
                    <button className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                      تقدم الآن
                    </button>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
