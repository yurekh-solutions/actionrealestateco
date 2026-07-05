import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Calendar, Eye, Tag } from 'lucide-react'

export default function News() {
  const { t } = useTranslation()
  const news = [
    { title: 'أكشن للعقارات تطلق مشروعاً سكنياً جديداً في السالمية', date: '15 يونيو 2026', category: 'مشاريع', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80', excerpt: 'أعلنت شركة أكشن للعقارات عن إطلاق مشروعها السكني الجديد في منطقة السالمية، والذي يضم 120 وحدة سكنية فاخرة.' },
    { title: 'ارتفاع أسعار العقارات في الكويت بنسبة 14% خلال 2026', date: '10 يونيو 2026', category: 'سوق', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', excerpt: 'كشف تقرير جديد عن ارتفاع ملحوظ في أسعار العقارات بالكويت خلال النصف الأول من عام 2026.' },
    { title: 'أكشن للعقارات تفوز بجائزة أفضل شركة عقارية في الكويت', date: '5 يونيو 2026', category: 'جوائز', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', excerpt: 'حصلت الشركة على جائزة أفضل شركة عقارية في الكويت لعام 2026 من مجلة العقارات الدولية.' },
    { title: 'شراكة استراتيجية مع أكبر المطورين في الشرق الأوسط', date: '1 يونيو 2026', category: 'شراكات', img: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80', excerpt: 'وقعت أكشن للعقارات شراكة استراتيجية مع مجموعة التطوير العقارية الرائدة في المنطقة.' },
    { title: 'إطلاق منصة الذكاء الاصطناعي للتقييم العقاري', date: '25 مايو 2026', category: 'تكنولوجيا', img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80', excerpt: 'أطلقت الشركة منصة ذكاء اصطناعي متطورة للتقييم العقاري الفوري باستخدام تقنيات التعلم الآلي.' },
    { title: 'افتتاح مكتب جديد في شرق العاصمة', date: '20 مايو 2026', category: 'توسع', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80', excerpt: 'افتتحت أكشن للعقارات مكتبها الجديد في أبراج شرق العاصمة لتعزيز حضورها في السوق.' },
    { title: 'دليل المشتري: كيف تختار عقارك الأول في الكويت', date: '15 مايو 2026', category: 'نصائح', img: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80', excerpt: 'دليل شامل للمستثمرين الجدد يشرح خطوات شراء العقار الأول في الكويت.' },
    { title: 'نمو الاستثمار العقاري الأجنبي في الكويت', date: '10 مايو 2026', category: 'سوق', img: 'https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=600&q=80', excerpt: 'تشير البيانات إلى تزايد اهتمام المستثمرين الأجانب بالسوق العقاري الكويتي.' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.news')} | Action Real Estate</title>
        <meta name="description" content="آخر أخبار السوق العقاري الكويتي وأخبار شركة أكشن للعقارات" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">الأخبار</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              آخر <span className="text-gold">الأخبار</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">تابع آخر أخبار وتطورات السوق العقاري</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {news.map((n, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-52 overflow-hidden">
                    <img src={n.img} alt={n.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-bold flex items-center gap-1">
                      <Tag className="w-3 h-3" />{n.category}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-slate-400 text-xs mb-3">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{n.date}</span>
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{Math.floor(Math.random() * 500 + 100)} مشاهدة</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">{n.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{n.excerpt}</p>
                    <button className="mt-4 text-blue-600 text-sm hover:underline">اقرأ المزيد ←</button>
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
