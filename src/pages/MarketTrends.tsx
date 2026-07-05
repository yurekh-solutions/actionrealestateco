import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { TrendingUp, TrendingDown, BarChart3, DollarSign, Home, Building2, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function MarketTrends() {
  const { t } = useTranslation()
  const trends = [
    { area: 'السالمية', type: 'شقق', change: '+8.5%', direction: 'up', avgPrice: '420,000', transactions: 234, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80' },
    { area: 'حولي', type: 'تجاري', change: '+12.3%', direction: 'up', avgPrice: '890,000', transactions: 156, img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80' },
    { area: 'شرق', type: 'فاخر', change: '+15.7%', direction: 'up', avgPrice: '1,250,000', transactions: 89, img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80' },
    { area: 'الجابرية', type: 'شقق', change: '-2.1%', direction: 'down', avgPrice: '350,000', transactions: 178, img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=600&q=80' },
    { area: 'الشويخ', type: 'صناعي', change: '+5.4%', direction: 'up', avgPrice: '670,000', transactions: 67, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80' },
    { area: 'الرميثية', type: 'فلل', change: '+9.8%', direction: 'up', avgPrice: '780,000', transactions: 112, img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=600&q=80' },
  ]

  const stats = [
    { icon: BarChart3, label: 'إجمالي المعاملات', value: '2,847' },
    { icon: DollarSign, label: 'متوسط السعر', value: '520K د.ك' },
    { icon: Home, label: 'عقارات مدرجة', value: '4,521' },
    { icon: TrendingUp, label: 'نمو السوق', value: '+11.2%' },
  ]

  return (
    <>
      <Helmet><title>{t('nav.markettrends')} | Action Real Estate</title><meta name="description" content="تحليل اتجاهات سوق العقارات في الكويت" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">اتجاهات السوق</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">اتجاهات <span className="text-gold">السوق</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">تحليل شامل لاتجاهات سوق العقارات في الكويت</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl glass-card text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mx-auto mb-4"><s.icon className="w-6 h-6 text-blue-600" /></div>
                  <p className="text-2xl font-bold text-slate-900 mb-1">{s.value}</p>
                  <p className="text-slate-500 text-sm">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal><h2 className="font-display text-3xl font-bold text-slate-900 mb-8">أحدث <span className="text-gold">الاتجاهات</span></h2></Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {trends.map((t, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-40 overflow-hidden"><img src={t.img} alt={t.area} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" /><div className="absolute bottom-4 right-4 flex items-center gap-2"><span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${t.direction === 'up' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>{t.direction === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{t.change}</span></div></div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3"><h3 className="text-lg font-bold text-slate-900">{t.area}</h3><span className="text-blue-600/70 text-sm">{t.type}</span></div>
                    <div className="flex items-center justify-between text-sm"><span className="text-slate-500">متوسط السعر</span><span className="text-slate-900 font-bold">{t.avgPrice} د.ك</span></div>
                    <div className="flex items-center justify-between text-sm mt-2"><span className="text-slate-500">المعاملات</span><span className="text-slate-900 font-bold">{t.transactions}</span></div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}><div className="text-center"><Link to="/market-reports" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">تقارير السوق الكاملة</Link></div></Reveal>
        </div>
      </section>
    </>
  )
}
