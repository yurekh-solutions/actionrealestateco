import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const { t } = useTranslation()
  const testimonials = [
    { name: 'عبدالله المطيري', role: 'مستثمر عقاري', text: 'تجربة استثنائية مع أكشن للعقارات. فريق محترف وخدمة راقية من البداية حتى التملك. أنصح بهم بشدة.', rating: 5, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
    { name: 'نورة السالم', role: 'صاحبة منزل', text: 'ساعدوني في إيجاد منزل أحلامي في السالمية. خدمة عملاء ممتازة ومتابعة مستمرة.', rating: 5, img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80' },
    { name: 'محمد العنزي', role: 'رجل أعمال', text: 'أفضل شركة عقارية تعاملت معها. الشفافية والاحترافية في أعلى مستوياتها.', rating: 5, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
    { name: 'فاطمة الرشيدي', role: 'مستثمرة', text: 'استثماراتي مع أكشن حققت عوائد ممتازة. فريق استشاري متميز ودراسات سوق دقيقة.', rating: 5, img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80' },
    { name: 'خالد العلي', role: 'مدير شركة', text: 'وفروا لنا مكتباً مثالياً في أفضل موقع تجاري. شكراً لفريقهم المتميز.', rating: 4, img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80' },
    { name: 'سارة الأحمد', role: 'طبيبة', text: 'عملية الشراء كانت سلسة وسريعة. فريق قانوني محترف ومتابعة ممتازة.', rating: 5, img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&q=80' },
    { name: 'يوسف الكندري', role: 'مهندس', text: 'خدمة إدارة الأملاك ممتازة. أرتاح بال كامل وأحصل على تقارير شهرية مفصلة.', rating: 5, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
    { name: 'ريم الشمري', role: 'سيدة أعمال', text: 'بعت عقاري بسعر أعلى من المتوقع بفضل استراتيجية التسويق الذكية.', rating: 5, img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.testimonials')} | Action Real Estate</title>
        <meta name="description" content="ماذا يقول عملاؤنا عن خدماتنا العقارية" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">آراء العملاء</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              ماذا يقول <span className="text-gold">عملاؤنا</span>
            </h1>
            <p className="text-white/50 text-lg">ثقة عملائنا هي أكبر إنجازاتنا</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 relative">
                  <Quote className="absolute top-6 left-6 w-10 h-10 text-blue-200/40" />
                  <div className="flex items-center gap-4 mb-6">
                    <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-blue-200" />
                    <div>
                      <h3 className="text-slate-900 font-bold">{t.name}</h3>
                      <p className="text-blue-600/70 text-sm">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-4">"{t.text}"</p>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} className={`w-4 h-4 ${si < t.rating ? 'text-blue-500 fill-blue-500' : 'text-slate-200'}`} />
                    ))}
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
