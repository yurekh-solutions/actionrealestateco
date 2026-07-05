import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Building2, Users, Award, Target, Eye, Heart, CheckCircle } from 'lucide-react'

export default function About() {
  const { t } = useTranslation()
  return (
    <>
      <Helmet>
        <title>{t('about.pageTitle')}</title>
        <meta name="description" content={t('about.pageDesc')} />
      </Helmet>

      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80" alt="AREC" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">{t('about.heroLabel')}</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              قصتنا <span className="text-gold">و رسالتنا</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl leading-relaxed">
              {t('about.heroSubtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="right">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-8">
                  رحلة <span className="text-gold">عشرين عاماً</span> من الإنجاز
                </h2>
                <div className="space-y-6 text-slate-500 leading-relaxed">
                  <p>{t('about.story1')}</p>
                  <p>{t('about.story2')}</p>
                  <p>{t('about.story3')}</p>
                </div>
              </div>
            </Reveal>
            <Reveal direction="left" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Building2, value: '+20', label: t('about.stats.yearsExp') },
                  { icon: Users, value: '+1200', label: t('about.stats.clients') },
                  { icon: Award, value: '+500', label: t('about.stats.projects') },
                  { icon: Target, value: '100%', label: t('about.stats.commitment') },
                ].map((s, i) => (
                  <motion.div key={i} whileHover={{ y: -5 }} className="relative rounded-2xl overflow-hidden h-52 group glass-card">
                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-4">
                      <s.icon className="w-8 h-8 text-blue-600/70 mb-3" />
                      <div className="text-2xl font-bold text-gold mb-1">{s.value}</div>
                      <div className="text-slate-500 text-sm">{s.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            <StaggerItem>
              <div className="relative p-10 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/50 rounded-full -translate-y-16 translate-x-16 blur-2xl" />
                <Eye className="w-10 h-10 text-blue-600 mb-6 relative z-10" />
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-4 relative z-10">{t('about.visionTitle')}</h3>
                <p className="text-slate-500 leading-relaxed relative z-10">
                  {t('about.visionText')}
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="relative p-10 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/50 rounded-full -translate-y-16 translate-x-16 blur-2xl" />
                <Heart className="w-10 h-10 text-blue-600 mb-6 relative z-10" />
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-4 relative z-10">{t('about.missionTitle')}</h3>
                <p className="text-slate-500 leading-relaxed relative z-10">
                  {t('about.missionText')}
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="gold-line" />
                <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">{t('about.valuesLabel')}</span>
                <div className="gold-line" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900">
                المبادئ التي <span className="text-gold">نعمل بها</span>
              </h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: t('about.values.integrity.title'), desc: t('about.values.integrity.desc') },
              { title: t('about.values.excellence.title'), desc: t('about.values.excellence.desc') },
              { title: t('about.values.innovation.title'), desc: t('about.values.innovation.desc') },
              { title: t('about.values.sustainability.title'), desc: t('about.values.sustainability.desc') },
              { title: t('about.values.partnership.title'), desc: t('about.values.partnership.desc') },
              { title: t('about.values.clientFirst.title'), desc: t('about.values.clientFirst.desc') },
            ].map((v, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -3 }} className="p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 text-center">
                  <h3 className="font-display text-xl font-bold text-blue-600 mb-3">{v.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
