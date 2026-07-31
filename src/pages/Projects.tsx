import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { MapPin, Calendar, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Projects() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const categories = [
    { key: 'all', label: t('common.all') },
    { key: 'residential', label: t('common.residential') },
    { key: 'commercial', label: t('common.commercial') },
    { key: 'industrial', label: t('common.industrial') },
    { key: 'healthcare', label: t('common.healthcare') },
    { key: 'education', label: t('common.educational') },
  ]

  const projects = [
    { title: 'مجمع الواحة السكني', category: 'residential', location: 'السالمية', year: '٢٠٢٣', area: '١٢,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=70&auto=format', desc: 'مجمع سكني فاخر يضم ٤٨ وحدة سكنية' },
    { title: 'برج الأعمال التجاري', category: 'commercial', location: 'شرق', year: '٢٠٢٢', area: '٢٥,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=70&auto=format', desc: 'برج تجاري من ٢٠ طابقاً في قلب المدينة' },
    { title: 'منطقة الشويخ الصناعية', category: 'industrial', location: 'الشويخ', year: '٢٠٢١', area: '٥٠,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=70&auto=format', desc: 'مجمع صناعي متكامل مع مستودعات حديثة' },
    { title: 'مركز الرعاية الصحية', category: 'healthcare', location: 'الجابرية', year: '٢٠٢٣', area: '٨,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=70&auto=format', desc: 'مركز طبي مجهز بأحدث التقنيات' },
    { title: 'مدرسة المستقبل', category: 'education', location: 'حطين', year: '٢٠٢٢', area: '١٥,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=70&auto=format', desc: 'مدرسة دولية بتصميم معماري مبتكر' },
    { title: 'فندق الخليج', category: 'commercial', location: 'السالمية', year: '٢٠٢٤', area: '٣٠,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=70&auto=format', desc: 'فندق ٥ نجوم بإطلالة بحرية خلابة' },
    { title: 'فلل المسيلة', category: 'residential', location: 'المسيلة', year: '٢٠٢٣', area: '٢٠,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=70&auto=format', desc: 'مجموعة فلل فاخرة بتصاميم عصرية' },
    { title: 'مستودعات الأحمدي', category: 'industrial', location: 'الأحمدي', year: '٢٠٢١', area: '٤٠,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=70&auto=format', desc: 'مستودعات لوجستية بمواصفات عالمية' },
    { title: 'مجمع البيان السكني', category: 'residential', location: 'بيان', year: '٢٠٢٤', area: '١٨,٠٠٠ م²', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=70&auto=format', desc: 'مجمع سكني راقي مع حدائق ومسبح' },
  ]

  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <>
      <Helmet>
        <title>{t('projects.pageTitle') || 'Projects | Action Real Estate'}</title>
        <meta name="description" content={t('projects.pageDesc') || 'Browse our diverse real estate projects in Kuwait'} />
      </Helmet>

      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=70&auto=format" alt="مشاريعنا" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/25" /><div className="aurora" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">مشاريعنا</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              أعمالنا <span className="text-gold">المميزة</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl leading-relaxed">
              مجموعة متنوعة من المشاريع العقارية الناجحة في مختلف القطاعات
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map(cat => (
                <button key={cat.key} onClick={() => setFilter(cat.key)} className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-500 ${
                  filter === cat.key ? 'bg-gradient-to-r from-slate-900 to-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600 shadow-sm'
                }`}>
                  {cat.label}
                </button>
              ))}
            </div>
          </Reveal>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div 
                  key={p.title} 
                  layout 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }} 
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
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
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                      
                      {/* Category badge */}
                      <div className="absolute top-4 right-4">
                        <span className="px-4 py-2 bg-blue-500 text-white text-xs font-bold rounded-full backdrop-blur-sm shadow-lg">
                          {categories.find(c => c.key === p.category)?.label}
                        </span>
                      </div>

                      {/* Year badge */}
                      <div className="absolute top-4 left-4">
                        <div className="flex items-center gap-2 px-3 py-2 bg-white/95 backdrop-blur-sm rounded-full shadow-lg">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          <span className="text-xs font-bold text-slate-900">{p.year}</span>
                        </div>
                      </div>

                      {/* Bottom info on image */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 px-4 py-2 bg-white/95 backdrop-blur-md rounded-xl shadow-xl">
                            <MapPin className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-slate-900">{p.location}</span>
                          </div>
                          <div className="px-4 py-2 bg-blue-500 backdrop-blur-md rounded-xl shadow-xl">
                            <span className="text-xs font-bold text-white">{p.area}</span>
                          </div>
                        </div>
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-slate-900/40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 flex items-center justify-center pointer-events-none">
                        <div className="text-center px-6">
                          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-full font-bold shadow-xl">
                            <span>استكشف المشروع</span>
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
                      <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
                        {p.desc}
                      </p>
                      
                      {/* Stats */}
                      <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                        <div className="flex items-center gap-2 text-slate-400 text-xs">
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          <span>{p.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-xs">
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          <span>{p.year}</span>
                        </div>
                        <div className="mr-auto px-3 py-1.5 bg-blue-50 rounded-lg">
                          <span className="text-blue-600 font-bold text-xs">{p.area}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              مهتم بالاستثمار <span className="text-gold">معنا؟</span>
            </h2>
            <p className="text-slate-500 text-lg mb-10">تواصل معنا لاكتشاف فرص استثمارية حصرية</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-base font-bold transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30">
              <span>تواصل معنا</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
