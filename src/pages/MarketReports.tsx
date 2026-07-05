import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { TrendingUp, TrendingDown, BarChart3, DollarSign, Building2, PieChart, ArrowLeft } from 'lucide-react'

export default function MarketReports() {
  const { t } = useTranslation()
  const reports = [
    { title: 'تقرير السوق العقاري - الربع الأول 2026', date: 'يناير 2026', type: 'ربع سنوي', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', summary: 'ارتفاع في أسعار العقارات السكنية بنسبة 12% مقارنة بالربع السابق' },
    { title: 'تحليل سوق المكاتب التجارية', date: 'فبراير 2026', type: 'تحليل', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80', summary: 'انخفاض في معدلات الشغور بالمكاتب التجارية مع زيادة الطلب' },
    { title: 'نظرة عامة على السوق العقاري الكويتي', date: 'مارس 2026', type: 'سنوي', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80', summary: 'نمو شامل في جميع قطاعات السوق العقاري مع توقعات إيجابية' },
    { title: 'تقرير المناطق الناشئة', date: 'أبريل 2026', type: 'تحليل', img: 'https://images.unsplash.com/photo-1518684079-3c830d168ffd?w=600&q=80', summary: 'فرص استثمارية واعدة في المناطق الجديدة بالكويت' },
    { title: 'تقرير العقارات الفاخرة', date: 'مايو 2026', type: 'ربع سنوي', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80', summary: 'زيادة الطلب على العقارات الفاخرة بنسبة 25% في 2026' },
    { title: 'تحليل أسعار الأراضي', date: 'يونيو 2026', type: 'تحليل', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80', summary: 'استقرار في أسعار الأراضي مع فرص في المناطق الجنوبية' },
  ]

  const marketStats = [
    { icon: TrendingUp, label: 'نمو السوق', value: '+14.5%', color: 'text-green-400', bg: 'bg-green-400/10' },
    { icon: DollarSign, label: 'متوسط السعر/م²', value: '950 د.ك', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { icon: Building2, label: 'صفقات الربع', value: '1,247', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { icon: PieChart, label: 'معدل الشغور', value: '87%', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.marketreports')} | Action Real Estate</title>
        <meta name="description" content="تقارير وتحليلات شاملة للسوق العقاري الكويتي" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">تقارير السوق</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              تحليلات <span className="text-gold">السوق العقاري</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">تقارير دورية شاملة عن أداء السوق العقاري الكويتي</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {marketStats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl glass-card text-center">
                  <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center mx-auto mb-3`}>
                    <s.icon className={`w-6 h-6 ${s.color}`} />
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mb-1">{s.value}</p>
                  <p className="text-slate-500 text-sm">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="gold-line" />
            <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">أحدث التقارير</span>
          </div>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reports.map((r, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={r.img} alt={r.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-bold">{r.type}</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <p className="text-blue-600/70 text-xs mb-2">{r.date}</p>
                    <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2">{r.title}</h3>
                    <p className="text-slate-500 text-sm mb-4">{r.summary}</p>
                    <button className="text-blue-600 text-sm hover:underline">قراءة التقرير ←</button>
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
