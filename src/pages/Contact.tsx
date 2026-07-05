import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import Reveal from '../components/Reveal'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react'

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 5000)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  const info = [
    { icon: MapPin, title: t('contact.info.address.title'), value: t('contact.info.address.value') },
    { icon: Phone, title: t('contact.info.phone.title'), value: t('contact.info.phone.value') },
    { icon: Mail, title: t('contact.info.email.title'), value: t('contact.info.email.value') },
    { icon: Clock, title: t('contact.info.hours.title'), value: t('contact.info.hours.value') },
  ]

  return (
    <>
      <Helmet>
        <title>{t('contact.pageTitle')}</title>
        <meta name="description" content={t('contact.pageDesc')} />
      </Helmet>

      {/* Hero */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" poster="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80"><source src="https://videos.pexels.com/video-files/37471277/37471277-uhd_2560_1440_25fps.mp4" type="video/mp4" /></video><img src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&q=80" alt="تواصل معنا" className="absolute inset-0 w-full h-full object-cover opacity-0" />
          <div className="absolute inset-0 bg-slate-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">{t('contact.heroLabel')}</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              دعنا <span className="text-gold">نتحدث</span>
            </h1>
            <p className="text-slate-500 text-lg max-w-3xl">{t('contact.heroSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {info.map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="p-8 rounded-2xl glass-card hover:border-blue-300/30 transition-all duration-500 text-center group">
                  <div className="w-14 h-14 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition-colors">
                    <item.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-blue-600/70 text-xs font-bold tracking-[0.2em] uppercase mb-3">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.value}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            <Reveal direction="right">
              <div className="p-8 rounded-2xl glass-card">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">{t('contact.form.title')}</h2>
                <p className="text-slate-500 text-sm mb-8">{t('contact.form.subtitle')}</p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-2">{t('contact.form.name')}</label>
                    <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="glass-input w-full" placeholder={t('contact.form.namePlaceholder')} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-2">{t('contact.form.email')}</label>
                      <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="glass-input w-full" placeholder="email@example.com" />
                    </div>
                    <div>
                      <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-2">{t('contact.form.phone')}</label>
                      <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="glass-input w-full" placeholder="٥٠٠٠٠٠٠٠" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-2">{t('contact.form.message')}</label>
                    <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="glass-input w-full resize-none" placeholder={t('contact.form.messagePlaceholder')} />
                  </div>
                  <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-black rounded-xl text-base font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-500">
                    {sent ? t('contact.form.success') : (<><Send className="w-4 h-4" /><span>{t('contact.form.submit')}</span></>)}
                  </button>
                </form>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.2}>
              <div className="rounded-2xl overflow-hidden glass-card h-full min-h-[400px]">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231322.34845389764!2d47.84733195!3d29.3755634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fc37b6a44655555%3A0x6e6e1d24e2c1bf5b!2sKuwait!5e0!3m2!1sen!2s!4v1700000000000" width="100%" height="100%" style={{ border: 0, minHeight: '400px' }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </Reveal>
          </div>

          {/* WhatsApp Button */}
          <Reveal>
            <div className="mt-12 text-center">
              <a href="https://wa.me/96522270099" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-blue-300/30 transition-all duration-300">
                <MessageCircle className="w-5 h-5 text-blue-600" />
                <span className="font-medium">{t('contact.whatsapp')}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
