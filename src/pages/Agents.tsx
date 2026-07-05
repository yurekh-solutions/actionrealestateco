import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Phone, Mail, MapPin, Star, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Agents() {
  const { t } = useTranslation()
  const agents = [
    { name: 'محمد العلي', role: 'مدير مبيعات أول', area: 'السالمية', deals: 156, rating: 4.9, img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', specialty: 'فلل وشقق فاخرة' },
    { name: 'فاطمة السالم', role: 'مستشارة عقارية', area: 'حولي', deals: 132, rating: 4.8, img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80', specialty: 'عقارات تجارية' },
    { name: 'خالد الرشيدي', role: 'مستشار استثماري', area: 'شرق', deals: 98, rating: 4.9, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', specialty: 'استثمارات عقارية' },
    { name: 'نورة العتيبي', role: 'مديرة مبيعات', area: 'الجابرية', deals: 145, rating: 4.7, img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80', specialty: 'عقارات سكنية' },
    { name: 'أحمد المطيري', role: 'مستشار عقاري', area: 'الشويخ', deals: 87, rating: 4.8, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', specialty: 'أراضي ومشاريع' },
    { name: 'سارة الأحمد', role: 'مستشارة تسويق', area: 'الرميثية', deals: 110, rating: 4.6, img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80', specialty: 'تسويق عقاري' },
  ]

  return (
    <>
      <Helmet>
        <title>المستشارون العقاريون | أكشن للعقارات</title>
        <meta name="description" content="فريق من أفضل المستشارين العقاريين في الكويت" />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1600880292203-757bb92b4b73?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1600880292203-757bb92b4b73?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">المستشارون</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              مستشاروك <span className="text-gold">العقاريون</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">نخبة من الخبراء العقاريين لمساعدتك في كل خطوة</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map((a) => (
              <StaggerItem key={a.name}>
                <motion.div whileHover={{ y: -8 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-700">
                  <div className="relative h-72 overflow-hidden">
                    <img src={a.img} alt={a.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />{a.rating}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-1">{a.name}</h3>
                      <p className="text-blue-400 text-sm">{a.role}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-3 rounded-xl bg-slate-50 text-center">
                        <p className="text-blue-600 font-bold text-lg">{a.deals}</p>
                        <p className="text-slate-400 text-xs">صفقة ناجحة</p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 text-center">
                        <p className="text-slate-900 font-bold text-sm">{a.area}</p>
                        <p className="text-slate-400 text-xs">المنطقة</p>
                      </div>
                    </div>
                    <p className="text-slate-500 text-sm mb-4 flex items-center gap-2"><Award className="w-4 h-4 text-blue-600/50" />{a.specialty}</p>
                    <div className="flex gap-3">
                      <a href="tel:+96512345678" className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-bold text-center hover:shadow-lg hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-2">
                        <Phone className="w-4 h-4" />اتصل
                      </a>
                      <Link to={`/agents/${a.name}`} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm text-center hover:border-blue-300/30 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
                        <Mail className="w-4 h-4" />الملف
                      </Link>
                    </div>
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
