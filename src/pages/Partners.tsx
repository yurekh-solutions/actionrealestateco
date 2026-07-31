import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'

export default function Partners() {
  const { t } = useTranslation()
  const partners = [
    { name: 'مجموعة أكشن القابضة', en: 'Action Group Holdings', sector: 'الشركة الأم', img: '/arec-logo.png' },
    { name: 'بنك الكويت الوطني', en: 'NBK', sector: 'تمويل عقاري', img: 'https://www.google.com/s2/favicons?domain=nbk.com&sz=128' },
    { name: 'بيت التمويل الكويتي', en: 'KFH', sector: 'تمويل إسلامي', img: 'https://www.google.com/s2/favicons?domain=kfh.com&sz=128' },
    { name: 'بنك برقان', en: 'Burgan Bank', sector: 'خدمات مصرفية', img: 'https://www.google.com/s2/favicons?domain=burgan.com&sz=128' },
    { name: 'بنك الخليج', en: 'Gulf Bank', sector: 'تمويل عقاري', img: 'https://www.google.com/s2/favicons?domain=e-gulfbank.com&sz=128' },
    { name: 'بنك بوبيان', en: 'Boubyan Bank', sector: 'تمويل إسلامي', img: 'https://www.google.com/s2/favicons?domain=bankboubyan.com&sz=128' },
    { name: 'بنك وربة', en: 'Warba Bank', sector: 'تمويل إسلامي', img: 'https://www.google.com/s2/favicons?domain=warbabank.com&sz=128' },
    { name: 'البنك التجاري الكويتي', en: 'CBK', sector: 'خدمات مصرفية', img: 'https://www.google.com/s2/favicons?domain=cbk.com&sz=128' },
    { name: 'بنك الكويت الدولي', en: 'KIB', sector: 'تمويل عقاري', img: 'https://www.google.com/s2/favicons?domain=kib.com.kw&sz=128' },
    { name: 'البنك الأهلي الكويتي', en: 'ABK', sector: 'خدمات مصرفية', img: 'https://www.google.com/s2/favicons?domain=abk.com.kw&sz=128' },
    { name: 'الهيئة العامة للاستثمار', en: 'KIA', sector: 'استثمار', img: 'https://www.google.com/s2/favicons?domain=kia.gov.kw&sz=128' },
    { name: 'بنك الائتمان الكويتي', en: 'KCB', sector: 'تمويل إسكاني', img: 'https://www.google.com/s2/favicons?domain=kcb.gov.kw&sz=128' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.partners')} | Action Real Estate</title>
        <meta name="description" content="شركاء النجاح في شركة أكشن للعقارات" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=70&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">شركاؤنا</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              شركاء <span className="text-gold">النجاح</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">نتعاون مع أفضل الشركات لتقديم خدمات متميزة لعملائنا</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -8 }} className="group relative p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-500 text-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/50 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-slate-50 ring-1 ring-slate-200/80 group-hover:ring-blue-300/60 group-hover:bg-white mx-auto mb-5 flex items-center justify-center transition-all duration-500">
                      <img src={p.img} alt={p.en} loading="lazy" className="w-11 h-11 object-contain grayscale-[30%] opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 mb-1 transition-colors duration-300">{p.name}</h3>
                    <p className="text-slate-400 text-[10px] font-semibold tracking-[0.15em] uppercase mb-2">{p.en}</p>
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600/80 text-xs font-medium">{p.sector}</span>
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
