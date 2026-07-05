import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Plus, X, Check, Home, MapPin, Maximize2, Bed, Bath, DollarSign } from 'lucide-react'

export default function CompareProperties() {
  const { t } = useTranslation()
  const [selected, setSelected] = useState([
    { title: 'شقة فاخرة في السالمية', price: '185,000 د.ك', beds: 3, baths: 2, area: 180, location: 'السالمية', type: 'شقة', year: 2023, parking: 2, img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80' },
    { title: 'فيلا حديثة في حولي', price: '450,000 د.ك', beds: 5, baths: 4, area: 350, location: 'حولي', type: 'فيلا', year: 2022, parking: 3, img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80' },
  ])

  const features = [
    { label: 'السعر', key: 'price', icon: DollarSign },
    { label: 'الموقع', key: 'location', icon: MapPin },
    { label: 'النوع', key: 'type', icon: Home },
    { label: 'غرف النوم', key: 'beds', icon: Bed },
    { label: 'الحمامات', key: 'baths', icon: Bath },
    { label: 'المساحة', key: 'area', icon: Maximize2 },
    { label: 'سنة البناء', key: 'year', icon: Check },
    { label: 'مواقف السيارات', key: 'parking', icon: Check },
  ]

  const allProperties = [
    { title: 'بنتهاوس في شرق', price: '580,000 د.ك', beds: 4, baths: 3, area: 280, location: 'شرق', type: 'بنتهاوس', year: 2024, parking: 2, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80' },
    { title: 'مكتب تجاري في الشويخ', price: '320,000 د.ك', beds: 0, baths: 2, area: 200, location: 'الشويخ', type: 'تجاري', year: 2021, parking: 4, img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80' },
    { title: 'شقة في الجابرية', price: '165,000 د.ك', beds: 2, baths: 2, area: 140, location: 'الجابرية', type: 'شقة', year: 2020, parking: 1, img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80' },
  ]

  return (
    <>
      <Helmet>
        <title>{t('nav.compareproperties')} | Action Real Estate</title>
        <meta name="description" content="قارن بين العقارات واختر الأنسب لك" />
      </Helmet>

      <section className="relative h-[40vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">المقارنة</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              قارن <span className="text-gold">العقارات</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          {selected.length > 0 && (
            <Reveal>
              <div className="rounded-2xl glass-card overflow-hidden mb-10">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr>
                        <th className="p-4 text-right text-slate-500 text-sm">المقارنة</th>
                        {selected.map((p, i) => (
                          <th key={i} className="p-4 text-center relative">
                            <button onClick={() => setSelected(selected.filter((_, idx) => idx !== i))}
                              className="absolute top-2 left-2 w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center hover:bg-red-500/30 transition-colors">
                              <X className="w-3 h-3 text-slate-500" />
                            </button>
                            <img src={p.img} alt={p.title} className="w-20 h-20 rounded-xl object-cover mx-auto mb-2" />
                            <p className="text-slate-900 text-sm font-bold">{p.title}</p>
                          </th>
                        ))}
                        {selected.length < 3 && (
                          <th className="p-4">
                            <button className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center mx-auto hover:border-blue-300/30 transition-colors">
                              <Plus className="w-6 h-6 text-slate-400" />
                            </button>
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {features.map((f, fi) => (
                        <tr key={fi} className="border-t border-slate-200">
                          <td className="p-4 text-slate-500 text-sm flex items-center gap-2">
                            <f.icon className="w-4 h-4 text-blue-600" />{f.label}
                          </td>
                          {selected.map((p, pi) => (
                            <td key={pi} className="p-4 text-center text-slate-900 font-bold text-sm">
                              {(p as any)[f.key]}
                            </td>
                          ))}
                          {selected.length < 3 && <td />}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          )}

          <div className="flex items-center gap-3 mb-6">
            <div className="gold-line" />
            <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">أضف للمقارنة</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {allProperties.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -3 }} className="p-4 rounded-2xl glass-card hover:border-blue-300/30 transition-all">
                  <img src={p.img} alt={p.title} className="w-full h-32 rounded-xl object-cover mb-3" />
                  <h3 className="text-slate-900 font-bold text-sm mb-2">{p.title}</h3>
                  <p className="text-blue-600 text-xs mb-3">{p.price}</p>
                  <button onClick={() => selected.length < 3 && setSelected([...selected, p])}
                    disabled={selected.length >= 3}
                    className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold disabled:opacity-30 hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                    أضف للمقارنة
                  </button>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
