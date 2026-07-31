import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react'

export default function BlogDetail() {
  const { t } = useTranslation()
  const { id } = useParams()

  const post = {
    title: 'دليل الاستثمار العقاري في الكويت 2024',
    category: 'استثمار',
    date: '١٥ يناير ٢٢٤',
    author: 'أحمد العلي',
    img: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=900&q=70&auto=format',
    content: `
      <p>يعد الاستثمار العقاري من أفضل الخيارات الاستثمارية في الكويت، حيث يوفر عوائد مجزية على المدى الطويل.</p>
      <h2>لماذا الاستثمار العقاري في الكويت؟</h2>
      <p>تتميز السوق العقاري الكويتي بالاستقرار والنمو المستمر، مما يجعله وجهة مثالية للمستثمرين.</p>
      <h2>أفضل المناطق للاستثمار</h2>
      <p>تعتبر مناطق مثل السالمية، حولي، وشرق من أفضل المناطق للاستثمار العقاري.</p>
      <h2>نصائح مهمة</h2>
      <ul>
        <li>ابحث عن المواقع المتميزة</li>
        <li>استشر خبراء العقارات</li>
        <li>دراسة السوق بعناية</li>
        <li>التخطيط المالي السليم</li>
      </ul>
    `
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | أكشن للعقارات</title>
        <meta name="description" content={post.title} />
      </Helmet>

      <section className="pt-24 pb-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-blue-600/60 hover:text-blue-600 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>العودة للمدونة</span>
          </Link>

          <Reveal>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="gold-line" />
                <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">{post.category}</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6">{post.title}</h1>
              <div className="flex items-center gap-6 text-slate-500 text-sm">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden mb-10">
              <img src={post.img} alt={post.title} className="w-full h-[400px] object-cover" />
            </div>

            <div className="prose prose-invert max-w-none">
              <div className="text-slate-600 leading-loose text-lg space-y-6" dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200 flex items-center justify-between">
              <span className="text-slate-500 text-sm">شارك المقال</span>
              <button className="p-3 rounded-xl bg-white border border-slate-200 text-blue-600 hover:bg-blue-50 transition-all">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
