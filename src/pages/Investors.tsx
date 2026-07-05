import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { TrendingUp, DollarSign, PieChart, FileText, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Investors() {
  const { t } = useTranslation()
  const opportunities = [
    { title: 'برج سكني في شرق العاصمة', investment: '2.5 مليون د.ك', roi: '18%', duration: '3 سنوات', status: 'متاح', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80' },
    { title: 'مجمع تجاري في حولي', investment: '5 مليون د.ك', roi: '22%', duration: '5 سنوات', status: 'متاح', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' },
    { title: 'فلل فاخرة في السالمية', investment: '1.8 مليون د.ك', roi: '15%', duration: '2 سنوات', status: 'قريباً', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80' },
    { title: 'أرض تجارية في الشويخ', investment: '3.2 مليون د.ك', roi: '25%', duration: '4 سنوات', status: 'متاح', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80' },
  ]

  const benefits = [
    { icon: TrendingUp, title: 'عوائد مرتفعة', desc: 'عوائد استثمارية تنافسية تصل إلى 25% سنوياً' },
    { icon: DollarSign, title: 'تمويل مرن', desc: 'خطط تمويل مرنة تناسب جميع المستثمرين' },
    { icon: PieChart, title: 'تنويع المحفظة', desc: 'خيارات متنوعة للاستثمار في قطاعات عقارية مختلفة' },
    { icon: FileText, title: 'شفافية كاملة', desc: 'تقارير دورية مفصلة عن أداء استثماراتك' },
  ]

  return (
    <>
      <Helmet>
        <title>الاستثمار | أكشن للعقارات</title>
        <meta name="description" content="فرص استثمارية عقارية مميزة في الكويت مع عوائد مجربة" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">الاستثمار</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              فرص <span className="text-gold">استثمارية</span> ذهبية
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">استثمر في أفضل العقارات الكويتية مع عوائد مضمونة</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl glass-card text-center hover:border-blue-300/30 transition-all duration-500">
                  <b.icon className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-slate-500 text-sm">{b.desc}</p>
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
            <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">الفرص المتاحة</span>
          </div>
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {opportunities.map((o, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={o.img} alt={o.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${o.status === 'متاح' ? 'bg-green-500/90 text-white' : 'bg-blue-500/90 text-white'}`}>{o.status}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{o.title}</h3>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 rounded-xl bg-slate-50"><p className="text-blue-600 font-bold">{o.investment}</p><p className="text-slate-400 text-xs mt-1">الاستثمار</p></div>
                      <div className="text-center p-3 rounded-xl bg-slate-50"><p className="text-green-600 font-bold">{o.roi}</p><p className="text-slate-400 text-xs mt-1">العائد</p></div>
                      <div className="text-center p-3 rounded-xl bg-slate-50"><p className="text-blue-600 font-bold">{o.duration}</p><p className="text-slate-400 text-xs mt-1">المدة</p></div>
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                      طلب تفاصيل
                    </button>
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
