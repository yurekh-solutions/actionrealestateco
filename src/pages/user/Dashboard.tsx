import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { Heart, MessageSquare, User, Settings, LogOut, Home, TrendingUp, Bell, ArrowLeft } from 'lucide-react'

export default function Dashboard() {
  const { user, profile, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  if (!user || !profile) {
    navigate('/login')
    return null
  }

  const tabs = [
    { key: 'overview', label: 'نظرة عامة', icon: Home },
    { key: 'favorites', label: 'المفضلة', icon: Heart },
    { key: 'inquiries', label: 'الاستفسارات', icon: MessageSquare },
    { key: 'profile', label: 'الملف الشخصي', icon: User },
  ]

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600/60 hover:text-blue-600 text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>العودة للرئيسية</span>
          </Link>
          <h1 className="font-display text-4xl font-bold text-slate-900 mb-2">
            مرحباً، <span className="text-gold">{profile.name}</span>
          </h1>
          <p className="text-slate-500">إدارة حسابك العقاري</p>
        </motion.div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <div className="space-y-2">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl text-right transition-all duration-300 ${
                  activeTab === tab.key
                    ? 'bg-gradient-to-r from-slate-900 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-400 shadow-sm'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-5 py-4 rounded-xl text-right bg-white border border-slate-200 text-red-500 hover:text-red-600 hover:bg-red-50 shadow-sm transition-all duration-300"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">تسجيل الخروج</span>
            </button>
          </div>

          {/* Content */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm min-h-[500px]">
            {activeTab === 'overview' && (
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">نظرة عامة</h2>
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="p-6 rounded-xl bg-blue-50 border border-blue-100">
                    <Heart className="w-6 h-6 text-blue-600 mb-3" />
                    <div className="text-3xl font-bold text-gold">{profile.favorites?.length || 0}</div>
                    <div className="text-slate-500 text-sm">عقار مفضل</div>
                  </div>
                  <div className="p-6 rounded-xl bg-blue-50 border border-blue-100">
                    <MessageSquare className="w-6 h-6 text-blue-600 mb-3" />
                    <div className="text-3xl font-bold text-gold">{profile.inquiries?.length || 0}</div>
                    <div className="text-slate-500 text-sm">استفسار</div>
                  </div>
                  <div className="p-6 rounded-xl bg-blue-50 border border-blue-100">
                    <TrendingUp className="w-6 h-6 text-blue-600 mb-3" />
                    <div className="text-3xl font-bold text-gold">نشط</div>
                    <div className="text-slate-500 text-sm">حالة الحساب</div>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">معلومات الحساب</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">الاسم</span>
                      <span className="text-slate-900">{profile.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">البريد الإلكتروني</span>
                      <span className="text-slate-900">{profile.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">الهاتف</span>
                      <span className="text-slate-900">{profile.phone || 'لم يتم إضافة رقم'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">تاريخ الانضمام</span>
                      <span className="text-slate-900">{new Date(profile.createdAt).toLocaleDateString('ar-KW')}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">العقارات المفضلة</h2>
                {profile.favorites?.length === 0 ? (
                  <div className="text-center py-20">
                    <Heart className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-500 text-lg mb-6">لا توجد عقارات مفضلة بعد</p>
                    <Link to="/properties" className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-bold">
                      استكشف العقارات
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {profile.favorites.map((id: string) => (
                      <div key={id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <span className="text-slate-900">{id}</span>
                        <button className="text-red-500 hover:text-red-600 text-sm">إزالة</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'inquiries' && (
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">الاستفسارات</h2>
                {profile.inquiries?.length === 0 ? (
                  <div className="text-center py-20">
                    <MessageSquare className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-500 text-lg mb-6">لا توجد استفسارات بعد</p>
                    <Link to="/contact" className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-bold">
                      تواصل معنا
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {profile.inquiries.map((inq: any, i: number) => (
                      <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <p className="text-slate-900 mb-2">{inq.message}</p>
                        <span className="text-slate-400 text-xs">{new Date(inq.createdAt).toLocaleDateString('ar-KW')}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">الملف الشخصي</h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-2">الاسم</label>
                    <input type="text" defaultValue={profile.name} className="glass-input w-full" />
                  </div>
                  <div>
                    <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-2">البريد الإلكتروني</label>
                    <input type="email" defaultValue={profile.email} className="glass-input w-full" disabled />
                  </div>
                  <div>
                    <label className="block text-blue-600/70 text-xs font-bold tracking-wider uppercase mb-2">الهاتف</label>
                    <input type="tel" defaultValue={profile.phone} className="glass-input w-full" />
                  </div>
                  <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-500">
                    حفظ التغييرات
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
