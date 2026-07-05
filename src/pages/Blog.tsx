import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Calendar, User, ArrowLeft } from 'lucide-react'

export default function Blog() {
  const { t } = useTranslation()
  const posts = [
    { id: 1, title: 'دليل الاستثمار العقاري في الكويت 2024', category: 'استثمار', date: '١٥ يناير ٢٠٤', author: 'أحمد العلي', img: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80', excerpt: 'كل ما تحتاج معرفته عن الاستثمار العقاري في الكويت...' },
    { id: 2, title: 'أفضل المناطق السكنية في الكويت', category: 'سكني', date: '١٠ يناير ٢٠٢٤', author: 'فاطمة محمد', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', excerpt: 'استعراض لأفضل المناطق السكنية للعائلات...' },
    { id: 3, title: 'كيف تختار العقار المناسب؟', category: 'نصائح', date: '٥ يناير ٠٢٤', author: 'خالد السالم', img: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80', excerpt: 'نصائح مهمة لاختيار العقار المثالي...' },
    { id: 4, title: 'اتجاهات السوق العقاري 2024', category: 'سوق', date: '١ يناير ٢٠٢٤', author: 'نورة العتيبي', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', excerpt: 'تحليل شامل لاتجاهات السوق العقاري...' },
    { id: 5, title: 'التمويل العقاري: خيارات وحلول', category: 'تمويل', date: '٢٨ ديسمبر ٢٢٣', author: 'محمد الرشيدي', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80', excerpt: 'دليل شامل لخيارات التمويل العقاري...' },
    { id: 6, title: 'صيانة العقار: دليل شامل', category: 'صيانة', date: '٢٥ ديسمبر ٢٠٢٣', author: 'سارة الأحمد', img: 'https://images.unsplash.com/photo-1581578731548-c6423934ef3c?w=800&q=80', excerpt: 'كل ما تحتاج معرفته عن صيانة العقار...' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.blog')} | Action Real Estate</title>
        <meta name="description" content="Real estate articles and tips" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">المدونة</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              مقالات <span className="text-gold">ونصائح</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <StaggerItem key={post.id}>
                <Link to={`/blog/${post.id}`}>
                  <motion.div whileHover={{ y: -8 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-700">
                    <div className="relative h-56 overflow-hidden">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-xs font-bold text-blue-600">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{post.title}</h3>
                      <p className="text-slate-500 text-sm mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-slate-400 text-xs">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
