import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ChevronDown, Search } from 'lucide-react'

export default function FAQ() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [search, setSearch] = useState('')

  const faqs = [
    { q: 'كيف أشتري عقاراً مع أكشن للعقارات؟', a: 'يمكنك البدء بتصفح عقاراتنا المتاحة، ثم التواصل معنا لحجز معاينة. فريقنا سيرشدك خلال جميع الخطوات من الاختيار حتى التملك.' },
    { q: 'ما هي الوثائق المطلوبة لشراء عقار؟', a: 'تحتاج إلى بطاقة مدنية سارية، إثبات دخل، عقد بيع ابتدائي، وشهادة من البنك العقاري. فريقنا القانوني يساعدك في تجهيز جميع المستندات.' },
    { q: 'هل تقدمون خدمات التمويل العقاري؟', a: 'نعم، نتعاون مع أكبر البنوك الكويتية لتوفير أفضل عروض التمويل العقاري بفوائد تنافسية وفترات سداد مرنة.' },
    { q: 'ما هي رسوم الخدمات العقارية؟', a: 'رسومنا تنافسية وشفافة. ن_charge عمولة 2% من قيمة العقار عند الشراء، ورسوم إدارة شهرية لخدمات إدارة الأملاك.' },
    { q: 'كيف يتم تقييم العقار؟', a: 'نستخدم منهجية تقييم معتمدة تشمل تحليل الموقع، المساحة، العمر، الحالة، وأسعار السوق المقارنة. كما نستخدم تقنيات الذكاء الاصطناعي.' },
    { q: 'هل يمكنني الاستثمار بعقار من خارج الكويت؟', a: 'بالتأكيد! نوفر خدمات متكاملة للمستثمرين الأجانب تشمل الاستشارة القانونية والمعاينة الافتراضية وإدارة العقار عن بُعد.' },
    { q: 'ما هي مدة عملية الشراء الكاملة؟', a: 'تستغرق عملية الشراء عادة من 2 إلى 4 أسابيع، تشمل الفحص القانوني والتقييم والتسجيل الرسمي.' },
    { q: 'هل تقدمون خدمات ما بعد البيع؟', a: 'نعم، نقدم خدمات شاملة بعد البيع تشمل إدارة العقار، الصيانة، وتحصيل الإيجارات.' },
    { q: 'كيف أبدأ عملية بيع عقاري معكم؟', a: 'تواصل معنا وسنرسل مقيّم متخصص لتحديد القيمة السوقية لعقارك، ثم نضع خطة تسويقية احترافية.' },
    { q: 'هل لديكم تطبيقات جوال؟', a: 'نعمل على تطوير تطبيق جوال متكامل سيتوفر قريباً على App Store و Google Play.' },
  ]

  const filtered = faqs.filter(f => f.q.includes(search) || f.a.includes(search))

  return (
    <>
      <Helmet>
        <title>{t('nav.faq')} | Action Real Estate</title>
        <meta name="description" content="إجابات على أكثر الأسئلة شيوعاً حول خدماتنا العقارية" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">الأسئلة الشائعة</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              أسئلة <span className="text-gold">شائعة</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative mb-10">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input type="text" placeholder="ابحث عن سؤال..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-4 glass-input rounded-xl" />
          </div>

          <div className="space-y-3">
            {filtered.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="rounded-2xl glass-card overflow-hidden">
                  <button onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full p-6 text-right flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                    <span className="text-slate-900 font-bold">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-blue-600 flex-shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                        <div className="px-6 pb-6 text-slate-500 leading-relaxed">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
