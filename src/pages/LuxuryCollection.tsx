import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Diamond, MapPin, Bed, Bath, Maximize2, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LuxuryCollection() {
  const { t } = useTranslation()
  const properties = [
    { title: 'قصر فاخر في شرق', price: '1,200,000 د.ك', beds: 7, baths: 8, area: 800, location: 'شرق', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', features: ['مسبح أولمبي', 'سينما خاصة', 'مصعد', 'حديقة'] },
    { title: 'بنتهاوس بانورامي', price: '850,000 د.ك', beds: 5, baths: 6, area: 500, location: 'السالمية', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', features: ['إطلالة 360°', 'تراس خاص', 'جاكوزي', 'خدمة فندقية'] },
    { title: 'فيلا شاطئية', price: '980,000 د.ك', beds: 6, baths: 7, area: 650, location: 'القبلة', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', features: ['وصول مباشر للبحر', 'مسبح إنفينيتي', 'شرفة بحرية', 'غرف خدم'] },
    { title: 'شقة سوبر ديلوكس', price: '650,000 د.ك', beds: 4, baths: 5, area: 380, location: 'حولي', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', features: ['تصميم إيطالي', 'مطبخ ذكي', 'نظام أمني', 'مواقف VIP'] },
    { title: 'فيلا مودرن', price: '1,500,000 د.ك', beds: 8, baths: 10, area: 1000, location: 'الرميثية', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80', features: ['ملعب تنس', 'صالة رياضية', 'ساونا', 'مرآب 6 سيارات'] },
    { title: 'قصر كلاسيكي', price: '2,000,000 د.ك', beds: 10, baths: 12, area: 1200, location: 'بنيد القار', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80', features: ['قاعة استقبال', 'مجلس ديوانية', 'حديقة ورد', 'نوافير'] },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.luxurycollection')} | Action Real Estate</title>
        <meta name="description" content="أفخم العقارات في الكويت - المجموعة الحصرية" />
      </Helmet>

      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">المجموعة الفاخرة</span>
            </div>
            <h1 className="font-display text-4xl md:text-7xl font-bold text-white mb-4">
              المجموعة <span className="gold-shimmer">الحصرية</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">أفخم العقارات في الكويت - مجموعة مختارة بعناية فائقة</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 gap-10">
            {properties.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -8 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-700">
                  <div className="relative h-72 overflow-hidden">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold flex items-center gap-1">
                      <Diamond className="w-3 h-3" />حصرية
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 right-4">
                      <p className="text-2xl font-bold gold-shimmer">{p.price}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{p.title}</h3>
                    <div className="flex items-center gap-4 text-slate-500 text-sm mb-4">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{p.location}</span>
                      <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{p.beds}</span>
                      <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{p.baths}</span>
                      <span className="flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5" />{p.area} م²</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {p.features.map((f, fi) => (
                        <span key={fi} className="px-2 py-1 rounded-full bg-blue-50 text-blue-600/70 text-xs border border-blue-100">{f}</span>
                      ))}
                    </div>
                    <Link to={`/properties/${i + 1}`} className="inline-flex items-center gap-2 text-blue-600 text-sm hover:gap-3 transition-all">
                      عرض التفاصيل <ArrowLeft className="w-3.5 h-3.5" />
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
