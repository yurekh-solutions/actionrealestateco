import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Search, Phone, Mail, MessageCircle, BookOpen, FileText, HelpCircle, HeadphonesIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HelpCenter() {
  const { t } = useTranslation()
  const categories = [
    { icon: BookOpen, title: 'دليل الشراء', desc: 'كل ما تحتاج معرفته عن شراء عقار', articles: 12 },
    { icon: FileText, title: 'دليل البيع', desc: 'خطوات بيع عقارك بأفضل سعر', articles: 8 },
    { icon: HelpCircle, title: 'الحساب والملف', desc: 'إدارة حسابك وإعداداتك', articles: 15 },
    { icon: MessageCircle, title: 'الدعم المباشر', desc: 'تواصل مع فريق الدعم', articles: 5 },
  ]

  const popularArticles = [
    'كيف أحجز معاينة عقار؟',
    'ما هي خطوات التسجيل في المنصة؟',
    'كيف أستخدم حاسبة التمويل العقاري؟',
    'ما هي وثائق إثبات الملكية؟',
    'كيف أضيف عقاري للبيع؟',
    'ما هي سياسة الخصوصية؟',
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.helpcenter')} | Action Real Estate</title>
        <meta name="description" content="مركز المساعدة والدعم الفني لشركة أكشن للعقارات" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">مركز المساعدة</span>
              <div className="gold-line" />
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              كيف يمكننا <span className="text-gold">مساعدتك</span>؟
            </h1>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" placeholder="ابحث عن إجابة..." className="w-full pr-12 pl-4 py-4 glass-input rounded-xl" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 text-center cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mx-auto mb-5">
                    <c.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{c.title}</h3>
                  <p className="text-slate-500 text-sm mb-3">{c.desc}</p>
                  <span className="text-blue-600/70 text-xs">{c.articles} مقال</span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="gold-line" />
                  <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">الأكثر بحثاً</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">مقالات شائعة</h2>
                <div className="space-y-3">
                  {popularArticles.map((a, i) => (
                    <button key={i} className="w-full p-4 rounded-xl glass-card text-right hover:border-blue-300/30 transition-all text-slate-600 hover:text-slate-900">
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="gold-line" />
                  <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">تواصل معنا</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">لم تجد إجابة؟</h2>
                <div className="space-y-4">
                  <a href="tel:+96512345678" className="flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-blue-300/30 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center"><Phone className="w-5 h-5 text-green-600" /></div>
                    <div><p className="text-slate-900 font-bold">اتصل بنا</p><p className="text-slate-500 text-sm">+965 1234 5678</p></div>
                  </a>
                  <a href="mailto:support@arec.kw" className="flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-blue-300/30 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><Mail className="w-5 h-5 text-blue-600" /></div>
                    <div><p className="text-slate-900 font-bold">أرسل إيميل</p><p className="text-slate-500 text-sm">support@arec.kw</p></div>
                  </a>
                  <Link to="/contact" className="flex items-center gap-4 p-5 rounded-2xl glass-card hover:border-blue-300/30 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><HeadphonesIcon className="w-5 h-5 text-blue-600" /></div>
                    <div><p className="text-slate-900 font-bold">الدعم المباشر</p><p className="text-slate-500 text-sm">متاح 24/7</p></div>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
