import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { X, ZoomIn } from 'lucide-react'

export default function Gallery() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('الكل')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const categories = ['الكل', 'شقق', 'فلل', 'تجاري', 'ديكورات', 'مشاريع']
  const images = [
    { src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', cat: 'فلل', title: 'فيلا حديثة' },
    { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', cat: 'فلل', title: 'فيلا فاخرة' },
    { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', cat: 'شقق', title: 'شقة بانورامية' },
    { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80', cat: 'تجاري', title: 'مكتب عصري' },
    { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80', cat: 'شقق', title: 'شقة عائلية' },
    { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80', cat: 'مشاريع', title: 'برج تجاري' },
    { src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', cat: 'فلل', title: 'فيلا مع مسبح' },
    { src: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80', cat: 'تجاري', title: 'مجمع تجاري' },
    { src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80', cat: 'مشاريع', title: 'مشروع سكني' },
    { src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80', cat: 'فلل', title: 'فيلا عصرية' },
    { src: 'https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=800&q=80', cat: 'ديكورات', title: 'تصميم داخلي' },
    { src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80', cat: 'ديكورات', title: 'ديكور فاخر' },
  ]

  const filtered = filter === 'الكل' ? images : images.filter(img => img.cat === filter)

  return (
    <>
      <Helmet>
        <title>{t('nav.gallery')} | Action Real Estate</title>
        <meta name="description" content="معرض صور عقاراتنا ومشاريعنا" />
      </Helmet>

      <section className="relative h-[45vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">معرض الصور</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              معرض <span className="text-gold">الصور</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${filter === c ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img, i) => (
              <motion.div key={img.src} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                onClick={() => setLightbox(i)}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer">
                <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-sm font-bold">{img.title}</p>
                  <p className="text-blue-200 text-xs">{img.cat}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-8" onClick={() => setLightbox(null)}>
            <button className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
            <img src={filtered[lightbox]?.src} alt="" className="max-w-full max-h-full rounded-xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
