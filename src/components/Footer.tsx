import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { MapPin, Phone, Mail, Facebook, Linkedin, Instagram, ArrowUp } from 'lucide-react'

export default function Footer() {
  const { isRTL } = useLanguage()
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="logo-dark"><img src="/arec-logo.png" alt="AREC" className="h-12 w-auto" /></div>
              <div>
                <span className="text-white font-bold text-lg block leading-tight">{isRTL ? 'أكشن للعقارات' : 'Action Real Estate'}</span>
                <span className="text-blue-400/60 text-[10px] tracking-[0.3em] uppercase">ACTION REAL ESTATE</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              شركة عقارية كويتية رائدة تأسست عام ٢٠٠٤. نقدم حلولاً عقارية مبتكرة ومتكاملة لعملائنا في جميع أنحاء الكويت.
            </p>
            <div className="flex gap-3 mb-6">
              {[
                { icon: Facebook, href: 'https://www.facebook.com/ARECkwt/' },
                { icon: Linkedin, href: 'https://www.linkedin.com/company/action-real-estate-co-' },
                { icon: Instagram, href: '#' },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-300">
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div>
            <h4 className="text-blue-400/70 text-xs font-bold tracking-[0.3em] uppercase mb-6">العقارات</h4>
            <ul className="space-y-3">
              {[
                { to: '/properties', label: 'جميع العقارات' },
                { to: '/luxury', label: 'المجموعة الفاخرة' },
                { to: '/commercial', label: 'عقارات تجارية' },
                { to: '/off-plan', label: 'على الخارطة' },
                { to: '/land', label: 'أراضي للبيع' },
                { to: '/auction', label: 'المزادات' },
                { to: '/developments', label: 'المشاريع التطويرية' },
              ].map((l, i) => (
                <li key={i}><Link to={l.to} className="text-slate-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-blue-400 transition-colors" />{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services & Guides */}
          <div>
            <h4 className="text-blue-400/70 text-xs font-bold tracking-[0.3em] uppercase mb-6">الخدمات والأدلة</h4>
            <ul className="space-y-3">
              {[
                { to: '/property-management', label: 'إدارة العقارات' },
                { to: '/legal-services', label: 'الخدمات القانونية' },
                { to: '/home-loans', label: 'القروض العقارية' },
                { to: '/insurance', label: 'التأمين' },
                { to: '/buying-guide', label: 'دليل الشراء' },
                { to: '/investment-guide', label: 'دليل الاستثمار' },
                { to: '/faq', label: 'الأسئلة الشائعة' },
              ].map((l, i) => (
                <li key={i}><Link to={l.to} className="text-slate-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 group"><span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-blue-400 transition-colors" />{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-blue-400/70 text-xs font-bold tracking-[0.3em] uppercase mb-6">تواصل معنا</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-blue-400/70 mt-0.5 shrink-0" /><span className="text-slate-400 text-sm">الكويت</span></li>
              <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-blue-400/70 shrink-0" /><a href="tel:+96522270099" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">٢٢٢٧٠٠٩٩</a></li>
              <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-blue-400/70 shrink-0" /><a href="mailto:info@actionrealestateco.com" className="text-slate-400 hover:text-blue-400 text-sm transition-colors">info@actionrealestateco.com</a></li>
            </ul>
            <h4 className="text-blue-400/70 text-xs font-bold tracking-[0.3em] uppercase mb-4">ساعات العمل</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between text-slate-400"><span>الأحد - الخميس</span><span className="text-slate-300">٨:٠٠ - ١٧:٠٠</span></li>
              <li className="flex justify-between text-slate-400"><span>الجمعة</span><span className="text-red-400/70">مغلق</span></li>
              <li className="flex justify-between text-slate-400"><span>السبت</span><span className="text-slate-300">٩:٠٠ - ١٣:٠٠</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} أكشن للعقارات. جميع الحقوق محفوظة.</p>
          <p className="text-slate-500 text-sm">Designed & Developed by <a href="https://www.yurekh.com/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">Yurekh Solutions</a></p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-slate-500 hover:text-blue-400 text-sm transition-colors">سياسة الخصوصية</Link>
            <Link to="/terms" className="text-slate-500 hover:text-blue-400 text-sm transition-colors">الشروط والأحكام</Link>
            <button onClick={scrollToTop} className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-300"><ArrowUp size={16} /></button>
          </div>
        </div>
      </div>
    </footer>
  )
}
