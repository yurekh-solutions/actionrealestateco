import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { TrendingUp } from 'lucide-react'

export default function ROICalculator() {
  const { t } = useTranslation()
  const [investment, setInvestment] = useState(500000)
  const [monthlyRent, setMonthlyRent] = useState(2000)
  const [expenses, setExpenses] = useState(500)
  const [years, setYears] = useState(10)

  const annualRent = monthlyRent * 12
  const annualExpenses = expenses * 12
  const netIncome = annualRent - annualExpenses
  const roi = (netIncome / investment) * 100
  const totalReturn = netIncome * years
  const totalRoi = ((totalReturn / investment) * 100)

  return (
    <>
      <Helmet>
        <title>حاسبة العائد على الاستثمار | أكشن للعقارات</title>
        <meta name="description" content="احسب عائد الاستثمار العقاري" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">أدوات</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              حاسبة <span className="text-gold">العائد</span>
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
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">مبلغ الاستثمار (د.ك)</label>
                  <input type="number" value={investment} onChange={e => setInvestment(Number(e.target.value))} className="glass-input w-full" />
                </div>
                <div>
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">الإيجار الشهري (د.ك)</label>
                  <input type="number" value={monthlyRent} onChange={e => setMonthlyRent(Number(e.target.value))} className="glass-input w-full" />
                </div>
                <div>
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">المصروفات الشهرية (د.ك)</label>
                  <input type="number" value={expenses} onChange={e => setExpenses(Number(e.target.value))} className="glass-input w-full" />
                </div>
                <div>
                  <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-3">عدد السنوات</label>
                  <input type="number" value={years} onChange={e => setYears(Number(e.target.value))} className="glass-input w-full" />
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.2}>
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-8">نتائج الاستثمار</h2>
                <div className="space-y-6">
                  <div className="p-6 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="text-blue-600/70 text-sm mb-2">العائد السنوي</div>
                    <div className="text-4xl font-bold text-gold">{roi.toFixed(2)}%</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">الدخل السنوي</div>
                      <div className="text-xl font-bold text-slate-900">{annualRent.toFixed(0)} د.ك</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">صافي الدخل</div>
                      <div className="text-xl font-bold text-slate-900">{netIncome.toFixed(0)} د.ك</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">العائد الكلي</div>
                      <div className="text-xl font-bold text-slate-900">{totalRoi.toFixed(0)}%</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-slate-500 text-sm mb-1">إجمالي العائد</div>
                      <div className="text-xl font-bold text-slate-900">{totalReturn.toFixed(0)} د.ك</div>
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
