import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import {
  Building2, MapPin, TrendingUp, Shield, Users, Award, ArrowLeft,
  CheckCircle, Star, ChevronDown, Phone, Sparkles, Crown, ArrowUp,
  Briefcase, LineChart, Wrench, Handshake, Gem, Globe2, Key, MessageSquare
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
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-slate-900/25" /><div className="aurora" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 via-slate-900/5 to-slate-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/10 via-transparent to-blue-950/5" />
      </motion.div>
      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 md:pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <div className="gold-line hidden sm:block" />
          <div className="px-4 py-2 md:px-6 md:py-3 bg-blue-500/20 backdrop-blur-xl border border-blue-400/30 rounded-full shadow-lg">
            <span className="text-white text-[10px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase whitespace-nowrap">Kuwait · Since 2004</span>
          </div>
          <div className="gold-line hidden sm:block" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.15] mb-8 tracking-tight"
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
            className="group w-full sm:w-64 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-base font-bold transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30 flex items-center justify-center gap-2"
          >
            استكشف مشاريعنا
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-64 px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-full text-base font-medium transition-all duration-500 hover:bg-white/20 hover:border-white/30 flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            احجز استشارة عقارية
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
  const partners = [
    { name: 'مجموعة أكشن القابضة', en: 'Action Group Holdings', logo: '/arec-logo.png' },
    { name: 'بنك الكويت الوطني', en: 'NBK', logo: 'https://www.google.com/s2/favicons?domain=nbk.com&sz=128' },
    { name: 'بيت التمويل الكويتي', en: 'KFH', logo: 'https://www.google.com/s2/favicons?domain=kfh.com&sz=128' },
    { name: 'بنك برقان', en: 'Burgan Bank', logo: 'https://www.google.com/s2/favicons?domain=burgan.com&sz=128' },
    { name: 'بنك الخليج', en: 'Gulf Bank', logo: 'https://www.google.com/s2/favicons?domain=e-gulfbank.com&sz=128' },
    { name: 'بنك بوبيان', en: 'Boubyan Bank', logo: 'https://www.google.com/s2/favicons?domain=bankboubyan.com&sz=128' },
    { name: 'بنك وربة', en: 'Warba Bank', logo: 'https://www.google.com/s2/favicons?domain=warbabank.com&sz=128' },
    { name: 'البنك التجاري الكويتي', en: 'CBK', logo: 'https://www.google.com/s2/favicons?domain=cbk.com&sz=128' },
    { name: 'بنك الكويت الدولي', en: 'KIB', logo: 'https://www.google.com/s2/favicons?domain=kib.com.kw&sz=128' },
    { name: 'البنك الأهلي الكويتي', en: 'ABK', logo: 'https://www.google.com/s2/favicons?domain=abk.com.kw&sz=128' },
  ]

  // Duplicate partners for seamless loop
  const duplicatedPartners = [...partners, ...partners]

  return (
    <section className="py-16 md:py-20 relative overflow-hidden bg-gradient-to-b from-white via-slate-50/60 to-white border-y border-slate-200/70">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 relative z-10">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="text-blue-600 text-xs tracking-[0.35em] uppercase font-bold">شركاؤنا</span>
            <div className="gold-line" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            موثوقون من <span className="text-gold">كبرى البنوك والمؤسسات</span>
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
            نفخر بشراكاتنا الاستراتيجية مع أبرز البنوك والمؤسسات المالية في الكويت
          </p>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative z-10" dir="ltr">
        {/* Gradient overlays for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Scrolling content */}
        <div className="flex animate-scroll py-2">
          {duplicatedPartners.map((partner, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-3 md:mx-4"
            >
              <div className="group relative px-6 py-5 md:px-8 md:py-6 bg-white border border-slate-200 rounded-2xl hover:border-blue-400/60 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-500 min-w-[200px] md:min-w-[230px]">
                {/* Hover gradient tint */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/60 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
                <div className="relative flex flex-col items-center justify-center gap-3">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-slate-50 ring-1 ring-slate-200/80 group-hover:ring-blue-300/60 group-hover:bg-white flex items-center justify-center overflow-hidden transition-all duration-500">
                    <img
                      src={partner.logo}
                      alt={partner.en}
                      loading="lazy"
                      className="w-9 h-9 md:w-10 md:h-10 object-contain grayscale-[35%] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                    />
                  </div>
                  <div className="text-center">
                    <span className="block text-slate-800 group-hover:text-blue-700 text-sm font-bold transition-colors duration-300" dir="rtl">
                      {partner.name}
                    </span>
                    <span className="block text-slate-400 group-hover:text-blue-500/70 text-[10px] font-semibold tracking-[0.15em] uppercase mt-0.5 transition-colors duration-300">
                      {partner.en}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 relative z-10">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-400 text-xs md:text-sm">
          <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-blue-500" /> شراكات مصرفية معتمدة</span>
          <span className="hidden md:block w-1 h-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-2"><Handshake className="w-4 h-4 text-blue-500" /> +٢٠ عاماً من الثقة</span>
          <span className="hidden md:block w-1 h-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-2"><Award className="w-4 h-4 text-blue-500" /> تمويل عقاري ميسّر عبر شركائنا</span>
        </div>
      </div>
    </section>
  )
}

/* ─── ABOUT ─── */
function AboutSection() {
  return (
    <section className="py-32 relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="orb orb-indigo w-[24rem] h-[24rem] -bottom-24 -left-24" />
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
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="space-y-3 md:space-y-4">
                  <div className="aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&q=70&auto=format" 
                      alt="فيلا فاخرة" 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                      loading="lazy"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=70&auto=format" 
                      alt="عقار تجاري" 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="space-y-3 md:space-y-4 pt-8 md:pt-10">
                  <div className="aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=70&auto=format" 
                      alt="برج حديث" 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                      loading="lazy"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=70&auto=format" 
                      alt="تصميم معماري" 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 5, repeat: Infinity }} 
                className="absolute -bottom-4 md:-bottom-6 -left-4 md:-left-6 px-4 md:px-6 py-3 md:py-4 bg-white rounded-xl md:rounded-2xl border border-blue-200 shadow-2xl"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-xs md:text-sm">+٥٠٠ مشروع</div>
                    <div className="text-slate-500 text-[10px] md:text-xs">منجز بنجاح</div>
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
    <section className="py-20 md:py-24 relative overflow-hidden bg-slate-900">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format" alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-slate-900/80" />
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-slate-900/50" />
        <div className="orb orb-blue w-96 h-96 -top-20 -right-20" />
        <div className="orb orb-indigo w-96 h-96 -bottom-20 -left-20" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="text-center p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-400/40 hover:bg-white/10 hover:-translate-y-1 transition-all duration-500 group card-shine">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-blue-500/20 backdrop-blur-xl border border-blue-400/30 mx-auto mb-4 md:mb-5 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500/30 transition-all duration-500">
                  <stat.icon className="w-6 h-6 md:w-7 md:h-7 text-blue-400 group-hover:text-blue-300 transition-colors" />
                </div>
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300 mb-2 md:mb-3">{stat.value}</div>
                <div className="text-white/60 text-xs md:text-sm font-medium">{stat.label}</div>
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
    { title: 'فلل المسيلة الفاخرة', location: 'المسيلة', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=70&auto=format', price: '٨٥٠,٠٠٠ د.ك', badge: 'جديد' },
    { title: 'برج شرق التجاري', location: 'شرق', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=70&auto=format', price: '١,٢٠٠,٠٠٠ د.ك', badge: 'مميز' },
    { title: 'مجمع السالمية', location: 'السالمية', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=70&auto=format', price: '٤٥٠,٠٠٠ د.ك', badge: 'حصري' },
  ]
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="orb orb-blue w-[26rem] h-[26rem] -top-32 -left-32" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 md:mb-16 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="gold-line" />
                <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">مشاريع مميزة</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">
                أحدث <span className="text-gold">مشاريعنا</span>
              </h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors group">
              <span>عرض الكل</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </Reveal>
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {properties.map((p, i) => (
            <StaggerItem key={i}>
              <motion.div 
                whileHover={{ y: -12 }} 
                className="group rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl hover:shadow-blue-500/15 border-2 border-slate-200 hover:border-blue-300 transition-all duration-700 card-shine"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={p.img} 
                    alt={p.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    loading="lazy"
                  />
                  {/* Enhanced gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-4 py-2 bg-blue-500 text-white text-xs font-bold rounded-full backdrop-blur-sm shadow-lg">
                      {p.badge}
                    </span>
                  </div>
                  
                  {/* Price tag - moved to overlay for better visibility */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div className="px-4 py-2 bg-white/95 backdrop-blur-md rounded-xl shadow-xl">
                      <div className="text-xs text-slate-500 mb-0.5">السعر</div>
                      <div className="text-blue-600 font-bold text-lg">{p.price}</div>
                    </div>
                    
                    {/* View button on hover */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <div className="w-12 h-12 bg-white/95 backdrop-blur-md rounded-xl flex items-center justify-center shadow-xl">
                        <ArrowLeft className="w-5 h-5 text-blue-600" />
                      </div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Content section */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-500">
                    <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                    <span className="text-sm">{p.location}، الكويت</span>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
        
        {/* Mobile view all button */}
        <div className="mt-10 text-center sm:hidden">
          <Link to="/projects" className="inline-flex items-center gap-2 px-8 py-3 bg-blue-50 text-blue-600 rounded-full font-medium hover:bg-blue-100 transition-colors">
            <span>عرض جميع المشاريع</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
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
    <section className="py-24 md:py-32 relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-dots opacity-60" />
      <div className="orb orb-blue w-[28rem] h-[28rem] -top-32 -left-32" />
      <div className="orb orb-indigo w-[28rem] h-[28rem] -bottom-32 -right-32" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-16 md:mb-20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدماتنا</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">
              حلول عقارية <span className="text-gold">شاملة</span>
            </h2>
          </div>
        </Reveal>
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
          {services.map((s, i) => (
            <StaggerItem key={i}>
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }} 
                className="group p-4 md:p-8 rounded-2xl md:rounded-3xl bg-gradient-to-br from-white to-slate-50/50 border border-slate-200/60 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-500 h-full relative overflow-hidden card-accent"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-100/0 group-hover:from-blue-50/50 group-hover:to-blue-100/30 transition-all duration-500 rounded-2xl md:rounded-3xl" />
                
                <div className="relative z-10">
                  <div className="w-11 h-11 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 flex items-center justify-center mb-3.5 md:mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all duration-500">
                    <s.icon className="w-5 h-5 md:w-7 md:h-7 text-blue-600 group-hover:text-blue-700 transition-colors" />
                  </div>
                  <h3 className="text-sm md:text-xl font-bold text-slate-900 mb-1.5 md:mb-3 group-hover:text-blue-600 transition-colors">{s.title}</h3>
                  <p className="text-slate-600 text-xs md:text-base leading-relaxed group-hover:text-slate-700 transition-colors">{s.desc}</p>
                </div>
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
    { title: 'السكني', img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=70&auto=format', desc: 'فلل ومجمعات سكنية فاخرة', count: '+١٢٠ مشروع' },
    { title: 'التجاري', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=70&auto=format', desc: 'أبراج ومكاتب تجارية حديثة', count: '+٨٥ مشروع' },
    { title: 'الصناعي', img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=70&auto=format', desc: 'مناطق صناعية ومستودعات', count: '+٤٠ مشروع' },
    { title: 'الصحي', img: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&q=70&auto=format', desc: 'مستشفيات ومراكز طبية', count: '+٢٥ مشروع' },
    { title: 'التعليمي', img: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=70&auto=format', desc: 'مدارس وجامعات', count: '+٣٠ مشروع' },
    { title: 'الضيافة', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=70&auto=format', desc: 'فنادق ومنتجعات فاخرة', count: '+١٥ مشروع' },
  ]
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">معرض الأعمال</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">
              قطاعات <span className="text-gold">نتميز فيها</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid lg:grid-cols-[280px_1fr] gap-6 md:gap-10 items-start">
          {/* Category buttons */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide">
            {industries.map((ind, i) => (
              <button 
                key={i} 
                onClick={() => setActive(i)} 
                className={`text-right px-5 md:px-6 py-3 md:py-4 rounded-xl text-sm font-bold transition-all duration-500 whitespace-nowrap ${
                  active === i 
                    ? 'bg-gradient-to-r from-slate-900 to-blue-600 text-white shadow-lg shadow-blue-500/30' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-400 shadow-sm'
                }`}
              >
                {ind.title}
                {active === i && <span className="block text-xs text-blue-200 mt-1">{ind.count}</span>}
              </button>
            ))}
          </div>
          
          {/* Image display */}
          <Reveal direction="left">
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden aspect-[16/10] border border-slate-200 shadow-lg group">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={active} 
                  src={industries[active].img} 
                  alt={industries[active].title}
                  initial={{ opacity: 0, scale: 1.05 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </AnimatePresence>
              {/* Enhanced gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
              
              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <motion.h3 
                  key={`t-${active}`} 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="font-display text-2xl md:text-3xl font-bold text-white mb-2"
                >
                  {industries[active].title}
                </motion.h3>
                <motion.p 
                  key={`d-${active}`} 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.1 }} 
                  className="text-white/80 text-base md:text-lg mb-3"
                >
                  {industries[active].desc}
                </motion.p>
                <motion.span 
                  key={`c-${active}`} 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.2 }} 
                  className="inline-block px-4 py-2 bg-blue-500 rounded-full text-white text-sm font-bold shadow-xl"
                >
                  {industries[active].count}
                </motion.span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-full font-bold shadow-xl">
                    <span>استكشف المشاريع</span>
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                </div>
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
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="orb orb-blue w-[26rem] h-[26rem] -top-24 -right-24" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <Reveal direction="right">
            <div className="relative">
              <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 shadow-lg aspect-[4/5] group">
                <img 
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=70&auto=format" 
                  alt="عقار مميز" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  loading="lazy"
                />
                {/* Subtle overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
              </div>
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 6, repeat: Infinity }} 
                className="absolute -top-4 md:-top-6 -right-4 md:-right-6 px-4 md:px-6 py-3 md:py-4 bg-white rounded-xl md:rounded-2xl border border-blue-200 shadow-2xl"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <Crown className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold text-xs md:text-sm">الأفضل في الكويت</div>
                    <div className="text-slate-500 text-[10px] md:text-xs">منذ ٢٠٠٤</div>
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
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-6 md:mb-8 leading-tight">
                لماذا تختار <span className="text-gold">أكشن للعقارات؟</span>
              </h2>
              <p className="text-slate-500 text-base md:text-lg leading-relaxed mb-8 md:mb-10">نبني ثقة وعلاقات طويلة الأمد مع عملائنا</p>
              <div className="grid grid-cols-2 gap-3 md:gap-6">
                {reasons.map((r, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }} 
                    transition={{ delay: i * 0.1 }} 
                    className="p-4 md:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300/50 hover:-translate-y-1 transition-all duration-500 group card-accent"
                  >
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all duration-500">
                      <r.icon className="w-5 h-5 md:w-7 md:h-7 text-blue-600" />
                    </div>
                    <h3 className="text-sm md:text-lg font-bold text-slate-900 mb-1.5 md:mb-2">{r.title}</h3>
                    <p className="text-slate-500 text-[11px] md:text-sm leading-relaxed">{r.desc}</p>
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
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="orb orb-blue w-[24rem] h-[24rem] top-1/3 -left-32" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-16 md:mb-20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">منهجيتنا</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">كيف <span className="text-gold">نعمل</span></h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {steps.map((step, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <motion.div 
                whileHover={{ y: -8, scale: 1.03 }} 
                className="relative p-4 md:p-8 rounded-2xl md:rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/80 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-500 group text-center overflow-hidden card-accent h-full"
              >
                {/* Background number */}
                <span className="font-display text-7xl md:text-8xl font-bold text-blue-500/5 absolute top-4 left-1/2 -translate-x-1/2 group-hover:text-blue-500/10 transition-colors">{step.num}</span>
                
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-100/0 group-hover:from-blue-50/40 group-hover:to-blue-100/20 transition-all duration-500 rounded-2xl md:rounded-3xl" />
                
                <div className="relative z-10">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center mx-auto mb-3 md:mb-5 font-bold text-xs md:text-base shadow-lg group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-blue-500/30 transition-all duration-500">
                    {step.num}
                  </div>
                  <h3 className="text-sm md:text-xl font-bold text-slate-900 mb-1.5 md:mb-3 group-hover:text-blue-600 transition-colors">{step.title}</h3>
                  <p className="text-slate-600 text-[11px] md:text-sm leading-relaxed group-hover:text-slate-700 transition-colors">{step.desc}</p>
                </div>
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
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="orb orb-blue w-[26rem] h-[26rem] -bottom-24 -left-24" />
      <div className="orb orb-indigo w-[26rem] h-[26rem] -top-24 -right-24" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">آراء العملاء</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">ماذا يقول <span className="text-gold">عملاؤنا</span></h2>
          </div>
        </Reveal>
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <StaggerItem key={i}>
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-gradient-to-br from-white to-slate-50/50 border border-slate-200/60 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-500 h-full flex flex-col relative overflow-hidden group card-accent"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-100/0 group-hover:from-blue-50/40 group-hover:to-blue-100/20 transition-all duration-500 rounded-2xl md:rounded-3xl" />
                
                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="flex gap-1 mb-5 md:mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 md:w-5 md:h-5 text-blue-500 fill-blue-500" />)}
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-6 md:mb-8 flex-1 text-base md:text-lg font-medium">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-5 border-t border-slate-200">
                    <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:shadow-blue-500/30 transition-all duration-500 shrink-0">
                      <span className="text-white font-bold text-base md:text-lg">{t.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold text-sm md:text-base">{t.name}</p>
                      <p className="text-slate-500 text-xs md:text-sm">{t.role}</p>
                    </div>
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

/* ─── AWARDS ─── */
function AwardsSection() {
  const awards = [
    { title: 'أفضل شركة عقارية', org: 'جوائز العقارات الكويتية', year: '٢٠٢٣' },
    { title: 'التميز في التطوير', org: 'مجلس التعاون الخليجي', year: '٢٠٢٢' },
    { title: 'أفضل خدمة عملاء', org: 'جوائز الأعمال الكويتية', year: '٢٠٢١' },
    { title: 'الابتكار العقاري', org: 'منتدى العقارات العربي', year: '٢٠٢٣' },
  ]
  return (
    <section className="py-20 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="orb orb-blue w-[24rem] h-[24rem] -top-24 -right-24" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-center mb-12 md:mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">إنجازاتنا</span>
              <div className="gold-line" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">جوائز <span className="text-gold">وتكريمات</span></h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {awards.map((a, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div 
                whileHover={{ y: -8, scale: 1.05 }} 
                className="p-5 md:p-6 rounded-2xl md:rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/60 text-center hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300/50 transition-all duration-500 group relative overflow-hidden card-accent"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-100/0 group-hover:from-blue-50/50 group-hover:to-blue-100/30 transition-all duration-500 rounded-2xl md:rounded-3xl" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-lg group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-blue-500/30 transition-all duration-500">
                    <Award className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <h3 className="text-sm md:text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{a.title}</h3>
                  <p className="text-slate-600 text-[10px] md:text-sm mb-1">{a.org}</p>
                  <span className="inline-block px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-blue-600 text-[10px] md:text-xs font-bold mt-2">{a.year}</span>
                </div>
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
    { q: 'هل تقدمون استشارات عقارية؟', a: 'نعم، نقدم استشارة أولية لفهم احتياجاتكم وتقديم الحلول المناسبة.' },
    { q: 'ما هي مناطق عملكم؟', a: 'نعمل في جميع أنحاء دولة الكويت، مع خبرة واسعة في المناطق الرئيسية.' },
  ]
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="orb orb-blue w-[24rem] h-[24rem] top-10 -right-32" />
      <div className="orb orb-indigo w-[24rem] h-[24rem] bottom-10 -left-32" />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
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
              <div className={`rounded-2xl bg-white border overflow-hidden transition-all duration-300 ${open === i ? 'border-blue-300 shadow-lg shadow-blue-500/10' : 'border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md'}`}>
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-6 text-right">
                  <span className={`font-medium transition-colors ${open === i ? 'text-blue-600' : 'text-slate-900'}`}>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-all duration-300 shrink-0 mr-4 ${open === i ? 'rotate-180 text-blue-600' : 'text-blue-500/50'}`} />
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
        <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format" alt="" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-slate-900/80" />
        <div className="absolute inset-0 bg-grid-dark" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900" />
        <div className="orb orb-blue w-[30rem] h-[30rem] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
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
            تواصل معنا اليوم واحصل على استشارة عقارية من فريق خبرائنا
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+96522270099" className="group w-full sm:w-72 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-base font-bold transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30 flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              اتصل بنا: ٢٢٢٧٠٠٩٩
            </a>
            <Link to="/contact" className="w-full sm:w-72 px-8 py-4 bg-white/10 border border-white/20 text-white rounded-full text-base font-medium transition-all duration-500 hover:bg-white/20 hover:border-white/30 flex items-center justify-center gap-2">
              <MessageSquare className="w-5 h-5" />
              أرسل رسالة
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
