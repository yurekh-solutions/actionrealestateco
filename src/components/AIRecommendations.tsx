import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, Home, MapPin, DollarSign, ArrowRight, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'

const recommendations = [
  { title: 'فيلا فاخرة في السالمية', price: '450,000', beds: 5, area: 'السالمية', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=70&auto=format', tag: 'موصى به' },
  { title: 'شقة حديثة في شرق', price: '185,000', beds: 3, area: 'شرق', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=70&auto=format', tag: 'جديد' },
  { title: 'بنتهاوس في الجابرية', price: '320,000', beds: 4, area: 'الجابرية', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=70&auto=format', tag: 'حصري' },
  { title: 'دوبلكس في الرميثية', price: '275,000', beds: 4, area: 'الرميثية', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=70&auto=format', tag: 'فرصة' },
  { title: 'شقة استثمارية في حولي', price: '125,000', beds: 2, area: 'حولي', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=70&auto=format', tag: 'عائد عالي' },
  { title: 'فيلا مع حديقة في الصديق', price: '380,000', beds: 6, area: 'الصديق', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=70&auto=format', tag: 'مميز' },
]

export default function AIRecommendations() {
  const [current, setCurrent] = useState(0)
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Show after 15s, but only if no other popup is open (single popup policy)
    const tryShow = () => {
      if (sessionStorage.getItem('arec_popup_open')) return false
      sessionStorage.setItem('arec_popup_open', 'ai')
      setShow(true)
      return true
    }
    let interval: ReturnType<typeof setInterval> | null = null
    const timer = setTimeout(() => {
      if (!tryShow()) {
        // Retry after the other popup closes
        interval = setInterval(() => { if (tryShow() && interval) clearInterval(interval) }, 10000)
      }
    }, 15000)
    return () => { clearTimeout(timer); if (interval) clearInterval(interval) }
  }, [])

  const close = () => {
    sessionStorage.removeItem('arec_popup_open')
    setShow(false)
  }

  const next = () => setCurrent((current + 1) % recommendations.length)

  if (!show) return null
  const rec = recommendations[current]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className="fixed top-24 right-6 z-40 w-[300px] max-w-[calc(100vw-3rem)]"
      >
        <div className="rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-2xl shadow-slate-900/10 overflow-hidden">
          <div className="p-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-slate-600 text-xs font-bold">مقترح لك بالذكاء الاصطناعي</span>
            </div>
            <button onClick={close} className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all">
              <X size={12} />
            </button>
          </div>

          <div className="relative h-36 overflow-hidden">
            <img src={rec.img} alt={rec.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-blue-600 text-white text-[10px] font-bold">{rec.tag}</span>
            <div className="absolute bottom-3 right-3 left-3">
              <p className="text-white font-bold text-sm">{rec.title}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-blue-200 text-xs font-bold flex items-center gap-1"><DollarSign className="w-3 h-3" />{rec.price} د.ك</span>
                <span className="text-white/60 text-xs flex items-center gap-1"><MapPin className="w-3 h-3" />{rec.area}</span>
                <span className="text-white/60 text-xs flex items-center gap-1"><Home className="w-3 h-3" />{rec.beds} غرف</span>
              </div>
            </div>
          </div>

          <div className="p-3 flex items-center gap-2">
            <button onClick={next} className="flex-1 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium flex items-center justify-center gap-1 hover:bg-slate-100 transition-all">
              <RefreshCw className="w-3 h-3" /> اقتراح آخر
            </button>
            <Link to="/properties" className="flex-1 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold flex items-center justify-center gap-1 hover:shadow-lg hover:shadow-blue-500/20 transition-all">
              عرض التفاصيل <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
