import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, ArrowRight, Home, DollarSign, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LeadCapture() {
  const [show, setShow] = useState(false)
  const [step, setStep] = useState(0) // 0=hidden, 1=popup, 2=form, 3=thanks
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', interest: 'buy', budget: '100-200' })

  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem('lead_dismissed')
      // Only one popup at a time site-wide
      const popupOpen = sessionStorage.getItem('arec_popup_open')
      if (!dismissed && !popupOpen) {
        sessionStorage.setItem('arec_popup_open', 'lead')
        setShow(true); setStep(1)
      }
    }, 30000) // Show after 30 seconds
    return () => clearTimeout(timer)
  }, [])

  const dismiss = () => {
    sessionStorage.setItem('lead_dismissed', 'true')
    sessionStorage.removeItem('arec_popup_open')
    setShow(false)
    setTimeout(() => setStep(0), 500)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // Store lead in localStorage (in production, send to backend/Firebase)
    const leads = JSON.parse(localStorage.getItem('arec_leads') || '[]')
    leads.push({ ...formData, timestamp: new Date().toISOString(), source: 'popup' })
    localStorage.setItem('arec_leads', JSON.stringify(leads))
    setStep(3)
    setTimeout(dismiss, 3000)
  }

  if (!show) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)]"
      >
        <div className="rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-2xl shadow-slate-900/10 overflow-hidden">
          {/* Header */}
          <div className="relative p-5 bg-gradient-to-r from-blue-50 to-blue-100/50 border-b border-slate-200">
            <button onClick={dismiss} className="absolute top-3 left-3 w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-all">
              <X size={14} />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-slate-900 font-bold text-sm">عرض حصري</p>
                <p className="text-blue-600/70 text-xs">خصم خاص لك اليوم</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  احصل على استشارة عقارية من خبرائنا. نقدم لك أفضل العروض والفرص الاستثمارية في الكويت.
                </p>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3 text-slate-500 text-sm"><Home className="w-4 h-4 text-blue-600" />أكثر من ٤٠٠٠ عقار متاح</div>
                  <div className="flex items-center gap-3 text-slate-500 text-sm"><DollarSign className="w-4 h-4 text-blue-600" />تمويل مرن يبدأ من ٥٪</div>
                  <div className="flex items-center gap-3 text-slate-500 text-sm"><MapPin className="w-4 h-4 text-blue-600" />أفضل المواقع في الكويت</div>
                </div>
                <button onClick={() => setStep(2)} className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                  احصل على العرض <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={submit} className="space-y-3">
                <input type="text" placeholder="الاسم الكامل" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500/30" />
                <input type="tel" placeholder="رقم الهاتف" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500/30" dir="ltr" />
                <input type="email" placeholder="البريد الإلكتروني" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500/30" dir="ltr" />
                <select value={formData.interest} onChange={e => setFormData({...formData, interest: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500/30">
                  <option value="buy" className="bg-white">شراء عقار</option>
                  <option value="rent" className="bg-white">إيجار عقار</option>
                  <option value="invest" className="bg-white">استثمار عقاري</option>
                  <option value="sell" className="bg-white">بيع عقار</option>
                </select>
                <select value={formData.budget} onChange={e => setFormData({...formData, budget: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-500/30">
                  <option value="50-100" className="bg-white">٥٠,٠٠٠ - ١٠٠,٠٠٠ د.ك</option>
                  <option value="100-200" className="bg-white">١٠٠,٠٠٠ - ٢٠٠,٠٠٠ د.ك</option>
                  <option value="200-500" className="bg-white">٢٠٠,٠٠٠ - ٥٠٠,٠٠٠ د.ك</option>
                  <option value="500+" className="bg-white">أكثر من ٥٠٠,٠٠٠ د.ك</option>
                </select>
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                  إرسال الطلب
                </button>
              </motion.form>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-8 h-8 text-emerald-400" />
                </div>
                <p className="text-slate-900 font-bold mb-1">تم إرسال طلبك بنجاح!</p>
                <p className="text-slate-500 text-sm">سيتواصل معك أحد خبرائنا قريباً</p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
