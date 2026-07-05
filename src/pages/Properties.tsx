import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { MapPin, Bed, Bath, Maximize, Search, Filter } from 'lucide-react'

export default function Properties() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { key: 'all', label: t('common.all') },
    { key: 'villa', label: t('properties.villa') || 'Villas' },
    { key: 'apartment', label: t('properties.apartment') || 'Apartments' },
    { key: 'commercial', label: t('common.commercial') },
    { key: 'land', label: t('properties.land') || 'Land' },
  ]

  const properties = [
    { id: 1, title: 'فيلا فاخرة في المسيلة', category: 'villa', location: 'المسيلة', price: '٨٥٠,٠٠٠', beds: 5, baths: 6, area: '٤٥٠', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80' },
    { id: 2, title: 'شقة مطلة على البحر', category: 'apartment', location: 'السالمية', price: '٣٠,٠٠٠', beds: 3, baths: 3, area: '١٨٠', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80' },
    { id: 3, title: 'مكتب تجاري في شرق', category: 'commercial', location: 'شرق', price: '٥٥٠,٠٠٠', beds: 0, baths: 2, area: '٢٢٠', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80' },
    { id: 4, title: 'أرض سكنية في بيان', category: 'land', location: 'بيان', price: '٤٢٠,٠٠٠', beds: 0, baths: 0, area: '٦٠٠', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80' },
    { id: 5, title: 'فيلا حديثة في حطين', category: 'villa', location: 'حطين', price: '٩٢٠,٠٠٠', beds: 6, baths: 7, area: '٥٢٠', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80' },
    { id: 6, title: 'شقة فاخرة في حولي', category: 'apartment', location: 'حولي', price: '٢٨٠,٠٠٠', beds: 2, baths: 2, area: '١٤٠', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80' },
  ]

  const filtered = properties.filter(p => {
    const matchesCategory = filter === 'all' || p.category === filter
    const matchesSearch = p.title.includes(searchTerm) || p.location.includes(searchTerm)
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Helmet>
        <title>{t('properties.pageTitle')}</title>
        <meta name="description" content={t('properties.pageDesc')} />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">العقارات</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              استكشف <span className="text-gold">عقاراتنا</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-col md:flex-row gap-4 mb-12">
              <div className="flex-1 relative">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="ابحث عن عقار..."
                  className="glass-input w-full pr-12"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat.key}
                    onClick={() => setFilter(cat.key)}
                    className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-500 ${
                      filter === cat.key
                        ? 'bg-blue-50 text-blue-600 border border-blue-200'
                        : 'glass-card text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link to={`/properties/${p.id}`}>
                    <motion.div whileHover={{ y: -8 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-700">
                      <div className="relative h-64 overflow-hidden">
                        <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        <div className="absolute top-4 right-4 px-3 py-1.5 bg-blue-500/90 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                          {categories.find(c => c.key === p.category)?.label}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{p.title}</h3>
                        <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{p.location}</span>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                          <div className="flex gap-4 text-slate-400 text-sm">
                            {p.beds > 0 && <span className="flex items-center gap-1"><Bed className="w-4 h-4" />{p.beds}</span>}
                            {p.baths > 0 && <span className="flex items-center gap-1"><Bath className="w-4 h-4" />{p.baths}</span>}
                            <span className="flex items-center gap-1"><Maximize className="w-4 h-4" />{p.area}م²</span>
                          </div>
                          <span className="text-blue-600 font-bold">{p.price} د.ك</span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
