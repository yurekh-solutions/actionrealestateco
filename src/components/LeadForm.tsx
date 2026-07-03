import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Send } from 'lucide-react'
import { addLead } from '../firebase/leads'

export default function LeadForm({ source = 'website' }: { source?: string }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await addLead({ ...form, source })
      setSuccess(true)
      setForm({ name: '', email: '', phone: '', interest: '', message: '' })
      setTimeout(() => setSuccess(false), 4000)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="الاسم الكامل"
          className="glass-input w-full"
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="البريد الإلكتروني"
          className="glass-input w-full"
        />
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="رقم الهاتف"
          className="glass-input w-full"
        />
        <select
          name="interest"
          value={form.interest}
          onChange={handleChange}
          className="glass-input w-full text-white/60"
        >
          <option value="" className="bg-[#0a0e1a]">نوع الخدمة</option>
          <option value="development" className="bg-[#0a0e1a]">تطوير عقاري</option>
          <option value="investment" className="bg-[#0a0e1a]">استثمار</option>
          <option value="buy-sell" className="bg-[#0a0e1a]">بيع وشراء</option>
          <option value="management" className="bg-[#0a0e1a]">إدارة أملاك</option>
          <option value="valuation" className="bg-[#0a0e1a]">تقييم عقاري</option>
          <option value="consulting" className="bg-[#0a0e1a]">استشارة</option>
        </select>
      </div>
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="رسالتك..."
        rows={4}
        className="glass-input w-full resize-none"
      />
      <button
        type="submit"
        disabled={loading}
        data-hover
        className="w-full py-3.5 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-400 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? (
          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send size={16} />
            إرسال الرسالة
          </>
        )}
      </button>

      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 text-green-400 text-sm bg-green-400/5 border border-green-400/10 rounded-xl p-4"
          >
            <CheckCircle size={18} />
            <span>تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
