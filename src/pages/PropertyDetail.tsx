import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { MapPin, Bed, Bath, Maximize, ArrowLeft, Phone, Mail, Share2, Heart } from 'lucide-react'

export default function PropertyDetail() {
  const { t } = useTranslation()
  const { id } = useParams()

  const property = {
    id: 1,
    title: 'فيلا فاخرة في المسيلة',
    location: 'المسيلة، الكويت',
    price: '٨٥٠,٠٠٠',
    beds: 5,
    baths: 6,
    area: '٤٥٠',
    category: 'فيلا',
    description: 'فيلا فاخرة بتصميم عصري في منطقة المسيلة الراقية. تتميز بمساحات واسعة وتشطيبات عالية الجودة.',
    features: ['مسبح خاص', 'حديقة كبيرة', 'موقف سيارات', 'نظام أمني', 'تكييف مركزي'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=70&auto=format',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=700&q=70&auto=format',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=700&q=70&auto=format',
    ]
  }

  return (
    <>
      <Helmet>
        <title>{property.title} | أكشن للعقارات</title>
        <meta name="description" content={property.description} />
      </Helmet>

      <section className="pt-20 md:pt-24 pb-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link to="/properties" className="inline-flex items-center gap-2 text-blue-600/70 hover:text-blue-600 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>العودة للعقارات</span>
          </Link>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            <Reveal direction="right">
              <div className="space-y-4 md:space-y-6">
                {/* Main image */}
                <div className="rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 shadow-lg aspect-[4/3] group">
                  <img 
                    src={property.images[0]} 
                    alt={property.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    loading="eager"
                  />
                </div>
                
                {/* Thumbnail grid */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {property.images.slice(1).map((img, i) => (
                    <div key={i} className="rounded-xl md:rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-[4/3] group cursor-pointer">
                      <img 
                        src={img} 
                        alt={`${property.title} - صورة ${i + 2}`} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.2}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="gold-line" />
                  <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">{property.category}</span>
                </div>
                <h1 className="font-display text-4xl font-bold text-slate-900 mb-4">{property.title}</h1>
                <div className="flex items-center gap-2 text-slate-500 mb-6">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>
                <div className="text-4xl font-bold text-gold mb-8">{property.price} د.ك</div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="p-4 rounded-xl glass-card text-center">
                    <Bed className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-slate-900">{property.beds}</div>
                    <div className="text-slate-500 text-sm">غرف نوم</div>
                  </div>
                  <div className="p-4 rounded-xl glass-card text-center">
                    <Bath className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-slate-900">{property.baths}</div>
                    <div className="text-slate-500 text-sm">حمامات</div>
                  </div>
                  <div className="p-4 rounded-xl glass-card text-center">
                    <Maximize className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-slate-900">{property.area}</div>
                    <div className="text-slate-500 text-sm">م²</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">الوصف</h2>
                  <p className="text-slate-600 leading-relaxed">{property.description}</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">المميزات</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {property.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-600">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a href="tel:+96522270099" className="flex-1 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-500">
                    <Phone className="w-5 h-5" />
                    <span>اتصل الآن</span>
                  </a>
                  <button className="p-4 rounded-xl glass-card text-blue-600 hover:bg-blue-50 transition-all">
                    <Heart className="w-6 h-6" />
                  </button>
                  <button className="p-4 rounded-xl glass-card text-blue-600 hover:bg-blue-50 transition-all">
                    <Share2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
