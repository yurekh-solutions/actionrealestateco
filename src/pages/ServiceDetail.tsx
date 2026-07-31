import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { Check, ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

const servicesData: Record<string, any> = {
  'residential': { title: 'العقارات السكنية', icon: '🏠', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=70&auto=format', desc: 'نوفر لك أفضل الخيارات السكنية من شقق وفلل ومنازل عائلية في أرقى مناطق الكويت.', features: ['شقق فاخرة في أبراج سكنية', 'فلل مستقلة مع حدائق خاصة', 'منازل عائلية واسعة', 'بنتهاوس بإطلالات بحرية', 'استوديوهات عصرية', 'توين هاوس حديثة'] },
  'commercial': { title: 'العقارات التجارية', icon: '🏢', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=70&auto=format', desc: 'حلول عقارية متكاملة للشركات والمؤسسات في أفضل المواقع التجارية.', features: ['مكاتب إدارية مجهزة', 'محلات تجارية في مواقع مميزة', 'مستودعات ومرافق تخزين', 'معارض تجارية', 'أبراج مكاتب فاخرة', 'مراكز أعمال متكاملة'] },
  'investment': { title: 'الاستشارات الاستثمارية', icon: '📊', img: 'https://images.unsplash.com/photo-1460472178825-e5240623afd5?w=1200&q=70&auto=format', desc: 'فريق من الخبراء يساعدك على اتخاذ أفضل القرارات الاستثمارية.', features: ['دراسات جدوى شاملة', 'تحليل السوق العقاري', 'تقييم العقارات', 'إدارة المحافظ الاستثمارية', 'استشارات التمويل', 'تقارير السوق الدورية'] },
  'management': { title: 'إدارة الأملاك', icon: '🔑', img: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200&q=70&auto=format', desc: 'خدمات إدارة أملاك احترافية تحافظ على ممتلكاتك وتعظم عوائدها.', features: ['إدارة الإيجارات', 'صيانة دورية وطارئة', 'تحصيل الإيجارات', 'التعامل مع المستأجرين', 'تقارير مالية شهرية', 'تأمين الممتلكات'] },
  'valuation': { title: 'التقييم العقاري', icon: '💎', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=70&auto=format', desc: 'تقييمات عقارية دقيقة ومعتمدة من خبراء معتمدين.', features: ['تقييم عقارات سكنية', 'تقييم عقارات تجارية', 'تقييم أراضي', 'تقييم مشاريع تطويرية', 'تقارير تقييم معتمدة', 'استشارات ما قبل الشراء'] },
  'legal': { title: 'الخدمات القانونية', icon: '⚖️', img: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=1200&q=70&auto=format', desc: 'فريق قانوني متخصص يضمن حقوقك في جميع المعاملات العقارية.', features: ['مراجعة عقود البيع', 'إعداد العقود القانونية', 'تسجيل العقارات', 'حل النزاعات العقارية', 'استشارات قانونية', 'متابعة الإجراءات الحكومية'] },
}

export default function ServiceDetail() {
  const { t } = useTranslation()
  const { id } = useParams()
  const service = servicesData[id || 'residential'] || servicesData['residential']

  return (
    <>
      <Helmet>
        <title>{service.title} | أكشن للعقارات</title>
        <meta name="description" content={service.desc} />
      </Helmet>

      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/25" /><div className="aurora" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Link to="/services" className="inline-flex items-center gap-2 text-blue-600/70 hover:text-blue-600 mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> العودة للخدمات
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">خدماتنا</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              <span className="text-gold">{service.title}</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">{service.desc}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="gold-line" />
                  <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">ما نقدمه</span>
                </div>
                <h2 className="font-display text-3xl font-bold text-slate-900 mb-8">خدماتنا تشمل</h2>
                <div className="space-y-4">
                  {service.features.map((f: string, i: number) => (
                    <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-xl glass-card hover:border-blue-300/30 transition-all">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="text-slate-700">{f}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="relative">
                <img src={service.img} alt={service.title} className="rounded-2xl w-full h-[500px] object-cover" />
                <div className="absolute inset-0 rounded-2xl border border-slate-200" />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-5xl">{service.icon}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">هل تحتاج <span className="text-gold">{service.title}</span>؟</h2>
            <p className="text-slate-500 mb-8 text-lg">تواصل معنا اليوم واحصل على استشارة متخصصة من خبرائنا</p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/contact" className="px-8 py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                تواصل معنا
              </Link>
              <a href="tel:+96512345678" className="px-8 py-3.5 rounded-full border border-slate-200 text-slate-700 hover:border-blue-300/30 transition-all">
                اتصل الآن
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
