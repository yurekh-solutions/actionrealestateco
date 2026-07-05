import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Gavel, Clock, DollarSign, MapPin, Calendar } from 'lucide-react'

export default function Auction() {
  const { t } = useTranslation()
  const auctions = [
    { title: 'شقة في السالمية', startPrice: '85,000 د.ك', currentBid: '92,000 د.ك', bids: 12, endDate: '20 يونيو 2026', location: 'السالمية', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80', status: 'جاري' },
    { title: 'فيلا في الرميثية', startPrice: '320,000 د.ك', currentBid: '345,000 د.ك', bids: 8, endDate: '22 يونيو 2026', location: 'الرميثية', img: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80', status: 'جاري' },
    { title: 'مكتب في حولي', startPrice: '150,000 د.ك', currentBid: '0 د.ك', bids: 0, endDate: '25 يونيو 2026', location: 'حولي', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80', status: 'قادم' },
    { title: 'أرض في صباح السالم', startPrice: '180,000 د.ك', currentBid: '0 د.ك', bids: 0, endDate: '28 يونيو 2026', location: 'صباح السالم', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80', status: 'قادم' },
  ]

  return (
    <>
      <Helmet><title>المزادات العقارية | أكشن للعقارات</title><meta name="description" content="مزادات عقارية حية بأفضل الأسعار" /></Helmet>
      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0"><video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" /><div className="absolute inset-0 bg-slate-900/25" /><div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" /></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4"><div className="gold-line" /><span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">المزادات</span></div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">المزادات <span className="text-gold">العقارية</span></h1>
            <p className="text-white/80 text-lg max-w-3xl">احصل على عقارك بأفضل سعر من خلال المزادات</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {auctions.map((a, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={a.img} alt={a.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${a.status === 'جاري' ? 'bg-green-500/90 text-white' : 'bg-blue-500/90 text-black'}`}>
                      <span className="flex items-center gap-1"><Gavel className="w-3 h-3" />{a.status}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{a.title}</h3>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-4"><MapPin className="w-3.5 h-3.5" />{a.location}</div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-3 rounded-xl bg-slate-50 text-center"><p className="text-slate-400 text-xs">سعر البداية</p><p className="text-slate-900 font-bold text-sm">{a.startPrice}</p></div>
                      <div className="p-3 rounded-xl bg-blue-50 text-center"><p className="text-blue-600/70 text-xs">المزاد الحالي</p><p className="text-blue-600 font-bold text-sm">{a.currentBid}</p></div>
                    </div>
                    <div className="flex items-center justify-between text-slate-400 text-xs mb-4">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{a.endDate}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{a.bids} عرض</span>
                    </div>
                    <button className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                      {a.status === 'جاري' ? 'قدّم عرضك' : 'سجّل للتنبيه'}
                    </button>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  )
}
