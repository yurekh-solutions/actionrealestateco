import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { MapPin, Bed, Bath, Maximize, Search, Filter, ArrowLeft } from 'lucide-react'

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
    { id: 1, title: 'فيلا فاخرة في المسيلة', category: 'villa', location: 'المسيلة', price: '٨٥٠,٠٠٠', beds: 5, baths: 6, area: '٤٥٠', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=700&q=70&auto=format' },
    { id: 2, title: 'شقة مطلة على البحر', category: 'apartment', location: 'السالمية', price: '٣٠,٠٠٠', beds: 3, baths: 3, area: '١٨٠', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=70&auto=format' },
    { id: 3, title: 'مكتب تجاري في شرق', category: 'commercial', location: 'شرق', price: '٥٥٠,٠٠٠', beds: 0, baths: 2, area: '٢٢٠', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=70&auto=format' },
    { id: 4, title: 'أرض سكنية في بيان', category: 'land', location: 'بيان', price: '٤٢٠,٠٠٠', beds: 0, baths: 0, area: '٦٠٠', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=70&auto=format' },
    { id: 5, title: 'فيلا حديثة في حطين', category: 'villa', location: 'حطين', price: '٩٢٠,٠٠٠', beds: 6, baths: 7, area: '٥٢٠', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=700&q=70&auto=format' },
    { id: 6, title: 'شقة فاخرة في حولي', category: 'apartment', location: 'حولي', price: '٢٨٠,٠٠٠', beds: 2, baths: 2, area: '١٤٠', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=700&q=70&auto=format' },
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
          <img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=70&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/25" /><div className="aurora" />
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
                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-500 ${
                      filter === cat.key
                        ? 'bg-gradient-to-r from-slate-900 to-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600 shadow-sm'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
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
                    <motion.div 
                      whileHover={{ y: -12 }} 
                      className="group rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl border-2 border-slate-200 hover:border-blue-300 transition-all duration-700 h-full flex flex-col"
                    >
                      {/* Image Section */}
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img 
                          src={p.img} 
                          alt={p.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                          loading="lazy"
                        />
                        {/* Enhanced gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />
                        
                        {/* Category badge */}
                        <div className="absolute top-4 right-4">
                          <span className="px-4 py-2 bg-blue-500 text-white text-xs font-bold rounded-full backdrop-blur-sm shadow-lg">
                            {categories.find(c => c.key === p.category)?.label}
                          </span>
                        </div>

                        {/* Hover overlay with property stats */}
                        <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                          <div className="text-center px-6">
                            <div className="flex items-center justify-center gap-6 mb-4">
                              {p.beds > 0 && (
                                <div className="text-white">
                                  <Bed className="w-6 h-6 mx-auto mb-1" />
                                  <span className="text-sm font-medium">{p.beds} غرف</span>
                                </div>
                              )}
                              {p.baths > 0 && (
                                <div className="text-white">
                                  <Bath className="w-6 h-6 mx-auto mb-1" />
                                  <span className="text-sm font-medium">{p.baths} حمام</span>
                                </div>
                              )}
                              <div className="text-white">
                                <Maximize className="w-6 h-6 mx-auto mb-1" />
                                <span className="text-sm font-medium">{p.area}م²</span>
                              </div>
                            </div>
                            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-full font-bold">
                              <span>عرض التفاصيل</span>
                              <ArrowLeft className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Content Section */}
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                          {p.title}
                        </h3>
                        
                        <div className="flex items-center gap-2 text-slate-500 mb-4">
                          <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                          <span className="text-sm">{p.location}</span>
                        </div>

                        {/* Stats Row */}
                        <div className="mt-auto pt-4 border-t border-slate-100">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-slate-400 text-sm">
                              {p.beds > 0 && (
                                <span className="flex items-center gap-1">
                                  <Bed className="w-4 h-4" />
                                  {p.beds}
                                </span>
                              )}
                              {p.baths > 0 && (
                                <span className="flex items-center gap-1">
                                  <Bath className="w-4 h-4" />
                                  {p.baths}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Maximize className="w-4 h-4" />
                                {p.area}م²
                              </span>
                            </div>
                            <div className="px-4 py-2 bg-blue-50 rounded-xl">
                              <span className="text-blue-600 font-bold text-sm">{p.price} د.ك</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {/* No results message */}
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">لا توجد نتائج</h3>
              <p className="text-slate-500">جرب تغيير الفلاتر أو البحث بكلمات مختلفة</p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
