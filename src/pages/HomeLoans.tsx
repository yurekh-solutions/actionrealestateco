import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Landmark, Percent, Clock, FileText, Calculator, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomeLoans() {
  const { t } = useTranslation()
  const banks = [
    { name: 'بنك الكويت الدولي', rate: '5.25%', maxAmount: '500,000 د.ك', maxYears: '20 سنة', logo: '🏦' },
    { name: 'بنك بوبيان', rate: '4.99%', maxAmount: '750,000 د.ك', maxYears: '25 سنة', logo: '🏛️' },
    { name: 'بيت التمويل', rate: '5.50%', maxAmount: '600,000 د.ك', maxYears: '20 سنة', logo: '🏠' },
    { name: 'بنك وربة', rate: '4.75%', maxAmount: '800,000 د.ك', maxYears: '25 سنة', logo: '💎' },
  ]

  const features = [
    { icon: Landmark, title: 'مقارنة العروض', desc: 'نقارن لك عروض جميع البنوك لنحصل على الأفضل' },
    { icon: Percent, title: 'أفضل الأرباح', desc: 'نسب أرباح تنافسية تبدأ من 4.75%' },
    { icon: Clock, title: 'موافقة سريعة', desc: 'موافقة مبدئية خلال 48 ساعة' },
    { icon: FileText, title: 'إجراءات سهلة', desc: 'نتولى جميع الأوراق والإجراءات' },
    { icon: Calculator, title: 'حاسبة ذكية', desc: 'احسب قسطك الشهري بسهولة' },
    { icon: Shield, title: 'ضمان شامل', desc: 'تأمين على الحياة والعقار' },
  ]

  return (
    <>
      <Helmet><title>{t('nav.homeloans')} | Action Real Estate</title><meta name="description" content="أفضل عروض القروض العقارية من البنوك الكويتية" /></Helmet>
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">القروض العقارية</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">القروض <span className="text-gold">العقارية</span></h1>
            <p className="text-slate-500 text-lg max-w-3xl">أفضل عروض التمويل من البنوك الكويتية</p>
          </motion.div>
        </div>
      </section>
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {banks.map((b, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-6 rounded-2xl glass-card hover:border-blue-300/30 transition-all text-center">
                  <div className="text-4xl mb-3">{b.logo}</div>
                  <h3 className="text-slate-900 font-bold mb-3">{b.name}</h3>
                  <p className="text-blue-600 text-2xl font-bold mb-1">{b.rate}</p>
                  <p className="text-slate-400 text-xs mb-2">نسبة الأرباح</p>
                  <p className="text-slate-500 text-sm">{b.maxAmount}</p>
                  <p className="text-slate-400 text-xs">{b.maxYears}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <div className="flex items-center gap-3 mb-10"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدماتنا</span></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div whileHover={{ y: -3 }} className="p-6 rounded-2xl glass-card hover:border-blue-300/30 transition-all flex gap-4">
                  <f.icon className="w-8 h-8 text-blue-600 flex-shrink-0" />
                  <div><h3 className="text-slate-900 font-bold mb-1">{f.title}</h3><p className="text-slate-500 text-sm">{f.desc}</p></div>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}><div className="mt-12 text-center flex items-center justify-center gap-4"><Link to="/mortgage-calculator" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">حاسبة التمويل</Link><Link to="/contact" className="px-8 py-3 rounded-full border border-slate-200 text-slate-700 hover:border-blue-300/30 transition-all">تقدم بطلب</Link></div></Reveal>
        </div>
      </section>
    </>
  )
}
