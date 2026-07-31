import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal, { StaggerContainer, StaggerItem } from '../components/Reveal'
import { MapPin, Building, TrendingUp, Home, DollarSign, Star, ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

const areaData: Record<string, any> = {
  'salmiya': { name: 'السالمية', nameEn: 'Salmiya', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format', avgPrice: '850 د.ك/م²', growth: '+12%', properties: 45, description: 'منطقة حيوية تقع في قلب محافظة حولي، تتميز بشواطئها الجميلة ومرينا الشهير. تجمع بين الطابع السكني والتجاري.' },
  'hawally': { name: 'حولي', nameEn: 'Hawally', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format', avgPrice: '780 د.ك/م²', growth: '+10%', properties: 38, description: 'منطقة تجارية وسكنية رئيسية، تضم أسواقاً شعبية ومراكز تسوق متنوعة. موقع استراتيجي يربط بين محافظات الكويت.' },
  'shuwaikh': { name: 'الشويخ', nameEn: 'Shuwaikh', img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=1200&q=70&auto=format', avgPrice: '920 د.ك/م²', growth: '+15%', properties: 28, description: 'منطقة صناعية وتجارية متطورة، تضم المنطقة الحرة وميناء الشويخ. وجهة استثمارية مميزة.' },
  'mubarakiya': { name: 'المباركية', nameEn: 'Mubarakiya', img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=1200&q=70&auto=format', avgPrice: '1,100 د.ك/م²', growth: '+18%', properties: 22, description: 'منطقة تاريخية عريقة في قلب العاصمة، تتميز بعمارتها التراثية وأسواقها التقليدية.' },
  'sharq': { name: 'الشرق', nameEn: 'Sharq', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format', avgPrice: '1,250 د.ك/م²', growth: '+20%', properties: 18, description: 'منطقة تجارية فاخرة على ساحل الخليج العربي، تضم أبراجاً تجارية وسياحية راقية.' },
  'qibla': { name: 'القبلة', nameEn: 'Qibla', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format', avgPrice: '950 د.ك/م²', growth: '+14%', properties: 32, description: 'منطقة ساحلية هادئة تتميز بكورنيش جميل وإطلالات بحرية خلابة.' },
  'jabriya': { name: 'الجابرية', nameEn: 'Jabriya', img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=1200&q=70&auto=format', avgPrice: '820 د.ك/م²', growth: '+11%', properties: 25, description: 'منطقة سكنية هادئة قريبة من الجامعة، مثالية للعائلات والطلاب.' },
  'romi': { name: 'الرميثية', nameEn: 'Rumaithiya', img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=1200&q=70&auto=format', avgPrice: '800 د.ك/م²', growth: '+9%', properties: 30, description: 'منطقة سكنية متطورة في حولي، تتميز بهدوئها وقربها من الخدمات.' },
  'bneid': { name: 'بنيد القار', nameEn: 'Bneid Al Gar', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=70&auto=format', avgPrice: '1,050 د.ك/م²', growth: '+16%', properties: 20, description: 'منطقة تجارية وسكنية فاخرة على ساحل العاصمة، تضم مشاريع عقارية متميزة.' },
}

export default function AreaDetail() {
  const { t } = useTranslation()
  const { id } = useParams()
  const area = areaData[id || 'salmiya'] || areaData['salmiya']

  const properties = [
    { title: 'شقة فاخرة في ' + area.name, price: '185,000 د.ك', beds: 3, baths: 2, area: 180, img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=70&auto=format', type: 'شقة' },
    { title: 'فيلا حديثة في ' + area.name, price: '450,000 د.ك', beds: 5, baths: 4, area: 350, img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=70&auto=format', type: 'فيلا' },
    { title: 'مكتب تجاري في ' + area.name, price: '320,000 د.ك', beds: 0, baths: 2, area: 200, img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=70&auto=format', type: 'تجاري' },
    { title: 'بنتهاوس بإطلالة بحرية', price: '580,000 د.ك', beds: 4, baths: 3, area: 280, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=70&auto=format', type: 'بنتهاوس' },
  ]

  const stats = [
    { icon: DollarSign, label: 'متوسط السعر', value: area.avgPrice },
    { icon: TrendingUp, label: 'نمو سنوي', value: area.growth },
    { icon: Building, label: 'عقارات متاحة', value: `${area.properties} عقار` },
    { icon: Star, label: 'تقييم المنطقة', value: '4.8/5' },
  ]

  return (
    <>
      <Helmet>
        <title>عقارات {area.name} | أكشن للعقارات</title>
        <meta name="description" content={`اكتشف أفضل العقارات في منطقة ${area.name} مع أكشن للعقارات`} />
      </Helmet>

      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={area.img} alt={area.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/25" /><div className="aurora" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Link to="/areas" className="inline-flex items-center gap-2 text-blue-600/70 hover:text-blue-600 mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> العودة للمناطق
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">{area.nameEn}</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              عقارات <span className="text-gold">{area.name}</span>
            </h1>
            <p className="text-white/80 text-lg max-w-3xl">{area.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-6 rounded-2xl glass-card text-center">
                  <s.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-slate-900 mb-1">{s.value}</p>
                  <p className="text-slate-500 text-sm">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="gold-line" />
            <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">العقارات</span>
          </div>
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            {properties.map((p, i) => (
              <StaggerItem key={i}>
                <motion.div whileHover={{ y: -5 }} className="group rounded-2xl glass-card overflow-hidden hover:border-blue-300/30 transition-all duration-500">
                  <div className="relative h-56 overflow-hidden">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-bold">{p.type}</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 right-4">
                      <p className="text-xl font-bold text-gold">{p.price}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{p.title}</h3>
                    <div className="flex items-center gap-4 text-slate-500 text-sm">
                      {p.beds > 0 && <span className="flex items-center gap-1"><Home className="w-3.5 h-3.5" />{p.beds} غرف</span>}
                      <span>{p.baths} حمام</span>
                      <span>{p.area} م²</span>
                    </div>
                    <Link to={`/properties/${i + 1}`} className="mt-4 inline-flex items-center gap-2 text-blue-600 text-sm hover:gap-3 transition-all">
                      عرض التفاصيل <ArrowLeft className="w-3.5 h-3.5" />
                    </Link>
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
