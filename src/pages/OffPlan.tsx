import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Calendar, DollarSign, TrendingUp, CheckCircle2, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function OffPlan() {
  const { t } = useTranslation()
  const projects = [
    { name: 'أبراج الخليج', location: 'شرق', price: 'من 180,000 د.ك', downPayment: '10%', completion: '2027', roi: '18%', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', features: ['إطلالة بحرية', 'مرافق فاخرة', 'تقسيط مرن'] },
    { name: 'فلل الواحة', location: 'الرميثية', price: 'من 350,000 د.ك', downPayment: '15%', completion: '2026', roi: '15%', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', features: ['مسبح خاص', 'حديقة', 'تصميم عصري'] },
    { name: 'مجمع النخيل', location: 'السالمية', price: 'من 120,000 د.ك', downPayment: '5%', completion: '2028', roi: '22%', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80', features: ['شقق متنوعة', 'مواقع مميزة', 'أسعار تنافسية'] },
    { name: 'قصر اللؤلؤ', location: 'القبلة', price: 'من 520,000 د.ك', downPayment: '20%', completion: '2026', roi: '20%', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', features: ['فلل فاخرة', 'إطلالة بحرية', 'خدمات 5 نجوم'] },
  ]

  const benefits = [
    { icon: DollarSign, title: 'أسعار أفضل', desc: 'أسعار أقل من السوق بنسبة 20-30%' },
    { icon: Calendar, title: 'خطط دفع مرنة', desc: 'تقسيط يصل إلى 5 سنوات بدون فوائد' },
    { icon: TrendingUp, title: 'عوائد مرتفعة', desc: 'قيمة العقار ترتفع مع اكتمال المشروع' },
  ]

  return (
    <>
      <Helmet>
        <title>عقارات على الخارطة | أكشن للعقارات</title>
        <meta name="description" content="عقارات على الخارطة بأسعار مميزة وخطط دفع مرنة" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">على الخارطة</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              عقارات <span className="text-gold">على الخارطة</span>
            </h1>
            <p className="text-slate-500 text-lg max-w-3xl">استثمر مبكراً واحصل على أفضل الأسعار والعوائد</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {benefits.map((b, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl glass-card text-center hover:border-blue-300/30 transition-all">
                  <b.icon className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-slate-500 text-sm">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-10">
            <div className="gold-line" />
            <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">المشاريع المتاحة</span>
          </div>
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {projects.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-56 overflow-hidden">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/90 text-white text-xs font-bold">على الخارطة</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{p.name}</h3>
                    <p className="text-slate-400 text-sm mb-4 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />التسليم: {p.completion}</p>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-slate-100 text-center"><p className="text-blue-600 font-bold text-sm">{p.price}</p><p className="text-slate-400 text-xs">السعر</p></div>
                      <div className="p-2 rounded-lg bg-white/5 text-center"><p className="text-green-400 font-bold text-sm">{p.downPayment}</p><p className="text-slate-400 text-xs">الدفعة الأولى</p></div>
                      <div className="p-2 rounded-lg bg-slate-100 text-center"><p className="text-blue-600 font-bold text-sm">{p.roi}</p><p className="text-slate-400 text-xs">العائد المتوقع</p></div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p.features.map((f, fi) => (
                        <span key={fi} className="px-2 py-1 rounded-full bg-slate-100 text-slate-500 text-xs flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-blue-500/50" />{f}</span>
                      ))}
                    </div>
                    <Link to="/contact" className="block text-center py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                      احجز الآن
                    </Link>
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
