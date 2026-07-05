import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Calculator } from 'lucide-react'

export default function MortgageCalculator() {
  const { t } = useTranslation()
  const [price, setPrice] = useState(500000)
  const [downPayment, setDownPayment] = useState(20)
  const [years, setYears] = useState(20)
  const [rate, setRate] = useState(5)

  const loanAmount = price * (1 - downPayment / 100)
  const monthlyRate = rate / 100 / 12
  const numPayments = years * 12
  const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1)
  const totalPayment = monthlyPayment * numPayments
  const totalInterest = totalPayment - loanAmount

  return (
    <>
      <Helmet>
        <title>حاسبة التمويل العقاري | أكشن للعقارات</title>
        <meta name="description" content="احسب أقساط التمويل العقاري" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <Calculator className="w-4 h-4 text-blue-600" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">أدوات</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              حاسبة <span className="text-gold">التمويل</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <Reveal direction="right">
              <div className="glass-card p-8 rounded-2xl space-y-6">
                <div>
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">سعر العقار (د.ك)</label>
                  <input type="number" value={price} onChange={e => setPrice(Number(e.target.value))} className="glass-input w-full" />
                </div>
                <div>
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">الدفعة الأولى (%)</label>
                  <input type="number" value={downPayment} onChange={e => setDownPayment(Number(e.target.value))} className="glass-input w-full" />
                </div>
                <div>
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">سنة القرض</label>
                  <input type="number" value={years} onChange={e => setYears(Number(e.target.value))} className="glass-input w-full" />
                </div>
                <div>
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">نسبة الفائدة (%)</label>
                  <input type="number" value={rate} onChange={e => setRate(Number(e.target.value))} step="0.1" className="glass-input w-full" />
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.2}>
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-8">نتائج الحساب</h2>
                <div className="space-y-6">
                  <div className="p-6 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="text-blue-600/70 text-sm mb-2">القسط الشهري</div>
                    <div className="text-4xl font-bold text-gold">{monthlyPayment.toFixed(0)} د.ك</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">مبلغ القرض</div>
                      <div className="text-xl font-bold text-slate-900">{loanAmount.toFixed(0)} د.ك</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">إجمالي الفوائد</div>
                      <div className="text-xl font-bold text-slate-900">{totalInterest.toFixed(0)} د.ك</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">إجمالي المدفوعات</div>
                      <div className="text-xl font-bold text-slate-900">{totalPayment.toFixed(0)} د.ك</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">الدفعة الأولى</div>
                      <div className="text-xl font-bold text-slate-900">{(price * downPayment / 100).toFixed(0)} د.ك</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
