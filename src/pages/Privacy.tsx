import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Shield, FileText, Scale } from 'lucide-react'

export default function Privacy() {
  const { t } = useTranslation()
  return (
    <>
      <Helmet>
        <title>{t('nav.privacy')} | Action Real Estate</title>
        <meta name="description" content="سياسة الخصوصية لشركة أكشن للعقارات" />
      </Helmet>

      <section className="pt-32 pb-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="gold-line" />
                <Shield className="w-5 h-5 text-blue-600" />
                <div className="gold-line" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                سياسة <span className="text-gold">الخصوصية</span>
              </h1>
              <p className="text-slate-500 text-lg">آخر تحديث: يناير ٢٠٢٤</p>
            </div>

            <div className="space-y-8 text-slate-600 leading-loose">
              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">١. جمع المعلومات</h2>
                <p>نقوم بجمع المعلومات التي تقدمها لنا طوعاً عند استخدام خدماتنا، بما في ذلك الاسم والبريد الإلكتروني ورقم الهاتف.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">. استخدام المعلومات</h2>
                <p>نستخدم المعلومات المجمعة لتحسين خدماتنا والتواصل معك بشأن العقارات والفرص الاستثمارية.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٣. حماية المعلومات</h2>
                <p>نلتزم بحماية معلوماتك الشخصية باستخدام أحدث تقنيات التشفير والأمان.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٤. مشاركة المعلومات</h2>
                <p>لا نشارك معلوماتك الشخصية مع أطراف ثالثة إلا بموافقتك الصريحة أو عندما يكون ذلك مطلوباً قانونياً.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٥. ملفات تعريف الارتباط</h2>
                <p>نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">٦. حقوقك</h2>
                <p>لديك الحق في الوصول إلى معلوماتك الشخصية وتصحيحها وحذفها في أي وقت.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">. التواصل معنا</h2>
                <p>لأي استفسارات حول سياسة الخصوصية، يرجى التواصل معنا على info@arec.com</p>
              </section>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
