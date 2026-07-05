import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { FileText } from 'lucide-react'

export default function Terms() {
  const { t } = useTranslation()
  return (
    <>
      <Helmet>
        <title>{t('nav.terms')} | Action Real Estate</title>
        <meta name="description" content="الشروط والأحكام لاستخدام خدمات أكشن للعقارات" />
      </Helmet>

      <section className="pt-32 pb-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="gold-line" />
                <FileText className="w-5 h-5 text-blue-600" />
                <div className="gold-line" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                الشروط <span className="text-gold">والأحكام</span>
              </h1>
              <p className="text-slate-500 text-lg">آخر تحديث: يناير ٢٠٢٤</p>
            </div>

            <div className="space-y-8 text-slate-600 leading-loose">
              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">١. قبول الشروط</h2>
                <p>باستخدامك لموقع أكشن للعقارات، فإنك توافق على الالتزام بهذه الشروط والأحكام.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٢. الخدمات</h2>
                <p>نقدم خدمات عقارية شاملة تشمل البيع والشراء والتأجير والاستشارات العقارية.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٣. المسؤولية</h2>
                <p>نسعى لتقديم معلومات دقيقة، لكننا لا نضمن دقة جميع المعلومات المعروضة على الموقع.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٤. الملكية الفكرية</h2>
                <p>جميع المحتويات على الموقع محمية بحقوق الملكية الفكرية ولا يجوز نسخها دون إذن.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٥. التعديلات</h2>
                <p>نحتفظ بالحق في تعديل هذه الشروط في أي وقت، وسنقوم بإخطارك بأي تغييرات جوهرية.</p>
              </section>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
