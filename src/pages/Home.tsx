import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import {
  Building2, MapPin, TrendingUp, Shield, Users, Award, ArrowLeft,
  CheckCircle, Star, ChevronDown, Phone, Sparkles, Crown, ArrowUp,
  Briefcase, LineChart, Wrench, Handshake, Gem, Globe2, Key
} from 'lucide-react'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>أكشن للعقارات | شركة عقارية رائدة في الكويت منذ 2004</title>
        <meta name="description" content="أكشن للعقارات - شركة عقارية كويتية رائدة تأسست عام 2004." />
      </Helmet>
      <Hero />
      <TrustedBy />
      <AboutSection />
      <StatsSection />
      <FeaturedProperties />
      <ServicesSection />
      <PortfolioSection />
      <WhyChooseUs />
      <ProcessSection />
      <TestimonialsSection />
      <AwardsSection />
      <FAQSection />
      <CTASection />
    </>
  )
}

/* ─── HERO ─── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.15])

  return (
    <div ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <video
          autoPlay muted loop playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-slate-900/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-slate-900/5 to-slate-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/10 via-transparent to-blue-950/5" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Gold line + badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <div className="gold-line" />
          <span className="text-blue-300 text-xs font-medium tracking-[0.3em] uppercase">Kuwait · Since 2004</span>
          <div className="gold-line" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-white leading-[1.05] mb-8 tracking-tight"
        >
          نبني أحلامكم
          <br />
          <span className="gold-shimmer">بواقع عقاري متميز</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          نقدم حلولاً عقارية مبتكرة ومتكاملة تشمل التطوير والاستثمار
          <br className="hidden md:block" />
          والبيع والشراء بأعلى معايير الجودة في دولة الكويت
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/projects"
            className="group px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-base font-bold transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30 flex items-center gap-2"
          >
            استكشف مشاريعنا
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="px-10 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-full text-base font-medium transition-all duration-500 hover:bg-white/20 hover:border-white/30 flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            احجز استشارة مجانية
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      

      {/* Side stats */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 right-8 hidden lg:flex flex-col gap-6"
      >
        {[
          { val: '+٢٠', label: 'عام خبرة' },
          { val: '+٥٠٠', label: 'مشروع' },
        ].map((s, i) => (
          <div key={i} className="text-right">
            <div className="text-3xl font-bold text-blue-300">{s.val}</div>
            <div className="text-white/50 text-xs tracking-wide">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ─── TRUSTED BY ─── */
function TrustedBy() {
  const partners = ['Action Group', 'KFH', 'Burgan Bank', 'Gulf Bank', 'NBK', 'KIA']
  return (
    <section className="py-10 border-y border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-slate-400 text-xs tracking-[0.3em] uppercase mb-6">شركاؤنا</p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {partners.map((p, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-slate-400 text-sm font-bold tracking-wider hover:text-blue-600 transition-colors duration-300"
            >
              {p}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── ABOUT ─── */
function AboutSection() {
  return (
    <section className="py-32 relative overflow-hidden bg-slate-50">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <Reveal direction="right">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="gold-line" />
                <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">من نحن</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-8 leading-[1.1]">
                أكثر من <span className="text-gold">عشرين عاماً</span>
                <br />من التميز العقاري
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                تأسست أكشن للعقارات عام ٢٠٠٤ كشركة تابعة لـ Action Group Holdings.
                شركة كويتية رائدة متخصصة في حلول العقارية المتكاملة.
              </p>
              <p className="text-slate-500 leading-relaxed mb-10">
                برأس مال ١٨ مليون دينار كويتي، تنوعت أصولنا من صالات العرض
                إلى المكاتب والفنادق والمجمعات السكنية.
              </p>
              <div className="space-y-4 mb-10">
                {['خبرة تزيد عن ٢٠ عاماً في السوق الكويتي', 'فريق متخصص من الخبراء العقاريين', 'حلول متكاملة من التطوير إلى الإدارة'].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-3 h-3 text-blue-600" />
                    </div>
                    <span className="text-slate-600">{item}</span>
                  </motion.div>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors group">
                <span>اعرف المزيد</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.2}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-56 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" alt="فيلا" className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" />
                  </div>
                  <div className="h-72 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" alt="عقار" className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" />
                  </div>
                </div>
                <div className="space-y-4 pt-10">
                  <div className="h-72 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80" alt="برج" className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" />
                  </div>
                  <div className="h-56 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                    <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80" alt="تصميم" className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" />
                  </div>
                </div>
              </div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -bottom-6 -left-6 px-6 py-4 bg-white rounded-2xl border border-blue-200 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-sm">+٥٠٠ مشروع</div>
                    <div className="text-slate-500 text-xs">منجز بنجاح</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ─── STATS ─── */
function StatsSection() {
  const stats = [
    { value: '+٢٠', label: 'عاماً من الخبرة', icon: Award },
    { value: '+٥٠٠', label: 'مشروع منجز', icon: Building2 },
    { value: '+١٢٠٠', label: 'عميل راضٍ', icon: Users },
    { value: '١٥٠M', label: 'د.ك قيمة المشاريع', icon: TrendingUp },
  ]
  return (
    <section className="py-24 relative overflow-hidden bg-slate-900">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-slate-900/80" />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-400/30 transition-all duration-500 group">
                <stat.icon className="w-8 h-8 text-blue-400/70 mx-auto mb-4 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300" />
                <div className="text-4xl md:text-5xl font-bold text-gold mb-3">{stat.value}</div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── FEATURED PROPERTIES ─── */
function FeaturedProperties() {
  const properties = [
    { title: 'فلل المسيلة الفاخرة', location: 'المسيلة', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80', price: '٨٥٠,٠٠٠ د.ك' },
    { title: 'برج شرق التجاري', location: 'شرق', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', price: '١,٢٠٠,٠٠٠ د.ك' },
    { title: 'مجمع السالمية', location: 'السالمية', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', price: '٤٥٠,٠٠٠ د.ك' },
  ]
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex items-end justify-between mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="gold-line" />
                <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">مشاريع مميزة</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">
                أحدث <span className="text-gold">مشاريعنا</span>
              </h2>
            </div>
            <Link to="/projects" className="hidden md:inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors group">
              <span>عرض الكل</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </Reveal>
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {properties.map((p, i) => (
            <StaggerItem key={i}>
              <motion.div whileHover={{ y: -8 }} className="group rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300/30 transition-all duration-700">
                <div className="relative h-64 overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-4 right-4">
                    <span className="text-blue-400 font-bold text-lg drop-shadow-lg">{p.price}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{p.title}</h3>
                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{p.location}، الكويت</span>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ─── SERVICES ─── */
function ServicesSection() {
  const services = [
    { icon: Building2, title: 'تطوير عقاري', desc: 'تطوير مشاريع عقارية مبتكرة بأعلى معايير الجودة والتصميم الحديث' },
    { icon: TrendingUp, title: 'استثمار عقاري', desc: 'فرص استثمارية مدروسة مع عوائد مجزية في السوق العقاري الكويتي' },
    { icon: Handshake, title: 'بيع وشراء', desc: 'خدمات وسيطة عقارية احترافية لضمان أفضل الصفقات' },
    { icon: Wrench, title: 'إدارة أملاك', desc: 'إدارة شاملة للعقارات وصيانتها بأحدث الأنظمة والتقنيات' },
    { icon: LineChart, title: 'تقييم عقاري', desc: 'تقييم دقيق واحترافي للعقارات بناءً على دراسات سوقية شاملة' },
    { icon: Briefcase, title: 'استشارات عقارية', desc: 'استشارات متخصصة من فريق خبراء لمساعدتكم في قراراتكم' },
  ]
  return (
    <section className="py-32 relative overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدماتنا</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">
              حلول عقارية <span className="text-gold">شاملة</span>
            </h2>
          </div>
        </Reveal>
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <StaggerItem key={i}>
              <motion.div whileHover={{ y: -5 }} className="group p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300/30 transition-all duration-500 h-full">
                <div className="w-14 h-14 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-500">
                  <s.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed">{s.desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ─── PORTFOLIO ─── */
function PortfolioSection() {
  const [active, setActive] = useState(0)
  const industries = [
    { title: 'السكني', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80', desc: 'فلل ومجمعات سكنية فاخرة', count: '+١٢٠ مشروع' },
    { title: 'التجاري', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80', desc: 'أبراج ومكاتب تجارية حديثة', count: '+٨٥ مشروع' },
    { title: 'الصناعي', img: 'https://images.unsplash.com/photo-1565636192335-b2b807116d5d?w=1200&q=80', desc: 'مناطق صناعية ومستودعات', count: '+٤٠ مشروع' },
    { title: 'الصحي', img: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&q=80', desc: 'مستشفيات ومراكز طبية', count: '+٢٥ مشروع' },
    { title: 'التعليمي', img: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80', desc: 'مدارس وجامعات', count: '+٣٠ مشروع' },
    { title: 'الضيافة', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80', desc: 'فنادق ومنتجعات فاخرة', count: '+١٥ مشروع' },
  ]
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">معرض الأعمال</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">
              قطاعات <span className="text-gold">نتميز فيها</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 items-start">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {industries.map((ind, i) => (
              <button key={i} onClick={() => setActive(i)} className={`text-right px-6 py-4 rounded-xl text-sm font-medium transition-all duration-500 whitespace-nowrap ${
                active === i ? 'bg-blue-50 text-blue-600 border border-blue-200' : 'bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300'
              }`}>
                {ind.title}
                {active === i && <span className="block text-xs text-blue-500 mt-1">{ind.count}</span>}
              </button>
            ))}
          </div>
          <Reveal direction="left">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] border border-slate-200 shadow-sm group">
              <AnimatePresence mode="wait">
                <motion.img key={active} src={industries[active].img} alt={industries[active].title}
                  initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }} className="w-full h-full object-cover" />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <motion.h3 key={`t-${active}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl font-bold text-white mb-2">{industries[active].title}</motion.h3>
                <motion.p key={`d-${active}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-white/70 text-lg">{industries[active].desc}</motion.p>
                <motion.span key={`c-${active}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="inline-block mt-3 px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-sm">{industries[active].count}</motion.span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ─── WHY CHOOSE US ─── */
function WhyChooseUs() {
  const reasons = [
    { icon: Shield, title: 'موثوقية وأمان', desc: 'نلتزم بأعلى معايير الشفافية والنزاهة' },
    { icon: Gem, title: 'جودة استثنائية', desc: 'أفضل المواد والتقنيات في مشاريعنا' },
    { icon: Globe2, title: 'خبرة محلية', desc: 'معرفة عميقة بالسوق الكويتي والخليجي' },
    { icon: Key, title: 'حلول متكاملة', desc: 'من التطوير إلى الإدارة، نقدم كل ما تحتاجه' },
  ]
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <Reveal direction="right">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[4/5]">
                <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" alt="عقار" className="w-full h-full object-cover" />
              </div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute -top-6 -right-6 px-6 py-4 bg-white rounded-2xl border border-blue-200 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-sm">الأفضل في الكويت</div>
                    <div className="text-slate-500 text-xs">منذ ٢٠٠٤</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.2}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="gold-line" />
                <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">لماذا نحن</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                لماذا تختار <span className="text-gold">أكشن للعقارات؟</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-10">نبني ثقة وعلاقات طويلة الأمد مع عملائنا</p>
              <div className="grid sm:grid-cols-2 gap-6">
                {reasons.map((r, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300/30 transition-all duration-500 group">
                    <r.icon className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{r.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{r.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ─── PROCESS ─── */
function ProcessSection() {
  const steps = [
    { num: '٠١', title: 'الاستشارة', desc: 'نستمع لاحتياجاتكم ونحلل متطلباتكم العقارية' },
    { num: '٠٢', title: 'التخطيط', desc: 'نضع خطة عقارية مفصلة حسب أهدافكم' },
    { num: '٠٣', title: 'التنفيذ', desc: 'ننفذ الخطة بأعلى معايير الجودة والشفافية' },
    { num: '٠٤', title: 'المتابعة', desc: 'متابعة مستمرة وتقارير دورية لضمان رضاكم' },
  ]
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">منهجيتنا</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">كيف <span className="text-gold">نعمل</span></h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <motion.div whileHover={{ y: -5 }} className="relative p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:shadow-lg hover:border-blue-300/30 transition-all duration-500 group text-center">
                <span className="font-display text-6xl font-bold text-blue-500/10 absolute top-4 left-1/2 -translate-x-1/2">{step.num}</span>
                <span className="text-blue-600 text-sm font-bold mb-4 block relative z-10 mt-6">{step.num}</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed relative z-10">{step.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── TESTIMONIALS ─── */
function TestimonialsSection() {
  const testimonials = [
    { name: 'أحمد المطيري', role: 'مدير استثماري', text: 'احترافية عالية ونتائج مبهرة. فريق عمل متميز يفهم السوق الكويتي.' },
    { name: 'فاطمة العنزي', role: 'رائدة أعمال', text: 'فريق محترف وخدمة ممتازة. ساعدونا في إيجاد المقر المثالي.' },
    { name: 'خالد الشمري', role: 'مطور عقاري', text: 'خبرتهم في السوق الكويتي لا تُضاهى. شراكة ناجحة ومثمرة.' },
  ]
  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">آراء العملاء</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">ماذا يقول <span className="text-gold">عملاؤنا</span></h2>
          </div>
        </Reveal>
        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <StaggerItem key={i}>
              <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300/30 transition-all duration-500 h-full flex flex-col">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-blue-500 fill-blue-500" />)}
                </div>
                <p className="text-slate-600 leading-relaxed mb-8 flex-1 text-lg">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

/* ─── AWARDS ─── */
function AwardsSection() {
  const awards = [
    { title: 'أفضل شركة عقارية', org: 'جوائز العقارات الكويتية', year: '٢٠٢٣' },
    { title: 'التميز في التطوير', org: 'مجلس التعاون الخليجي', year: '٢٠٢٢' },
    { title: 'أفضل خدمة عملاء', org: 'جوائز الأعمال الكويتية', year: '٢٠٢١' },
    { title: 'الابتكار العقاري', org: 'منتدى العقارات العربي', year: '٢٠٢٣' },
  ]
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">إنجازاتنا</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">جوائز <span className="text-gold">وتكريمات</span></h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-4 gap-6">
          {awards.map((a, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div whileHover={{ y: -5 }} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center hover:shadow-lg hover:border-blue-300/30 transition-all duration-500">
                <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{a.title}</h3>
                <p className="text-slate-500 text-sm mb-1">{a.org}</p>
                <span className="text-blue-600 text-xs font-bold">{a.year}</span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── FAQ ─── */
function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)
  const faqs = [
    { q: 'ما هي خدمات أكشن للعقارات؟', a: 'نقدم خدمات شاملة تشمل التطوير العقاري، الاستثمار، البيع والشراء، إدارة الأملاك، التقييم العقاري، والاستشارات.' },
    { q: 'كم سنة خبرة لدى الشركة؟', a: 'تأسست أكشن للعقارات عام ٢٠٠٤، مما يمنحنا أكثر من ٢٠ عاماً من الخبرة في السوق العقاري الكويتي.' },
    { q: 'هل تقدمون استشارات مجانية؟', a: 'نعم، نقدم استشارة أولية مجانية لفهم احتياجاتكم وتقديم الحلول المناسبة.' },
    { q: 'ما هي مناطق عملكم؟', a: 'نعمل في جميع أنحاء دولة الكويت، مع خبرة واسعة في المناطق الرئيسية.' },
  ]
  return (
    <section className="py-32 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">أسئلة شائعة</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">هل لديك <span className="text-gold">سؤال؟</span></h2>
          </div>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-6 text-right">
                  <span className="text-slate-900 font-medium">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-blue-500/50 transition-transform duration-300 shrink-0 mr-4 ${open === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="px-6 pb-6 text-slate-500 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CTA ─── */
function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden bg-slate-900">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-slate-900/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900" />
      </div>
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="gold-line" />
            <Sparkles className="w-4 h-4 text-blue-400" />
            <div className="gold-line" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
            جاهز لبدء رحلتك
            <br />
            <span className="gold-shimmer">العقارية؟</span>
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
            تواصل معنا اليوم واحصل على استشارة مجانية من فريق خبرائنا
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+96522270099" className="group px-10 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-base font-bold transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              اتصل بنا: ٢٢٢٧٠٠٩٩
            </a>
            <Link to="/contact" className="px-10 py-4 bg-white/10 border border-white/20 text-white rounded-full text-base font-medium transition-all duration-500 hover:bg-white/20 hover:border-white/30">
              أرسل رسالة
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
