import { useState, useEffect } from 'react'
import { getLeads, updateLeadStatus, type Lead } from '../../firebase/leads'
import { logout } from '../../firebase/auth'
import { useNavigate } from 'react-router-dom'
import { Users, TrendingUp, CheckCircle, LogOut, Eye, Clock } from 'lucide-react'

export default function Dashboard() {
  const navigate = useNavigate()
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  useEffect(() => { loadLeads() }, [])

  const loadLeads = async () => {
    setLoading(true)
    const data = await getLeads()
    setLeads(data)
    setLoading(false)
  }

  const handleLogout = async () => { await logout(); navigate('/admin') }

  const handleStatusChange = async (leadId: string, status: 'new' | 'contacted') => {
    await updateLeadStatus(leadId, status)
    setLeads((prev: Lead[]) => prev.map((l: Lead) => l.id === leadId ? { ...l, status } : l))
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '-'
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleDateString('ar-KW', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  const interestLabels: Record<string, string> = {
    development: 'تطوير عقاري', investment: 'استثمار', 'buy-sell': 'بيع وشراء',
    management: 'إدارة أملاك', valuation: 'تقييم عقاري', consulting: 'استشارة',
    buy: 'شراء', rent: 'إيجار', invest: 'استثمار', consult: 'استشارة', other: 'أخرى'
  }

  const newLeads = leads.filter((l: Lead) => l.status === 'new').length
  const contactedLeads = leads.filter((l: Lead) => l.status === 'contacted').length

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
            <p className="text-gray-400 mt-1">إدارة العملاء المحتملين</p>
          </div>
          <button onClick={handleLogout} data-hover
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-red-500 hover:border-red-200 transition-all shadow-sm"
          >
            <LogOut size={16} />
            خروج
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <Users size={24} className="text-blue-600" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">إجمالي العملاء</p>
                <p className="text-3xl font-bold text-gray-900">{leads.length}</p>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <TrendingUp size={24} className="text-blue-600" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">عملاء جدد</p>
                <p className="text-3xl font-bold text-blue-600">{newLeads}</p>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                <CheckCircle size={24} className="text-green-600" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">تم التواصل</p>
                <p className="text-3xl font-bold text-green-600">{contactedLeads}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">العملاء المحتملين</h2>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <div className="w-8 h-8 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />
            </div>
          ) : leads.length === 0 ? (
            <div className="p-12 text-center text-gray-400">لا يوجد عملاء بعد</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-right p-4 text-gray-400 text-sm font-medium">الاسم</th>
                    <th className="text-right p-4 text-gray-400 text-sm font-medium hidden md:table-cell">البريد</th>
                    <th className="text-right p-4 text-gray-400 text-sm font-medium hidden md:table-cell">الهاتف</th>
                    <th className="text-right p-4 text-gray-400 text-sm font-medium hidden lg:table-cell">الخدمة</th>
                    <th className="text-right p-4 text-gray-400 text-sm font-medium">الحالة</th>
                    <th className="text-right p-4 text-gray-400 text-sm font-medium hidden lg:table-cell">التاريخ</th>
                    <th className="text-right p-4 text-gray-400 text-sm font-medium">إجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map(lead => (
                    <tr key={lead.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-4"><p className="text-gray-900 font-medium text-sm">{lead.name}</p></td>
                      <td className="p-4 text-gray-500 text-sm hidden md:table-cell">{lead.email}</td>
                      <td className="p-4 text-gray-500 text-sm hidden md:table-cell">{lead.phone}</td>
                      <td className="p-4 text-gray-500 text-sm hidden lg:table-cell">{interestLabels[lead.interest] || lead.interest}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
                          lead.status === 'new' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-green-50 text-green-600 border border-green-100'
                        }`}>
                          {lead.status === 'new' ? <Clock size={12} /> : <CheckCircle size={12} />}
                          {lead.status === 'new' ? 'جديد' : 'تم التواصل'}
                        </span>
                      </td>
                      <td className="p-4 text-gray-400 text-sm hidden lg:table-cell">{formatDate(lead.createdAt)}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <button onClick={() => setSelectedLead(lead)} data-hover className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                            <Eye size={14} className="text-gray-500" />
                          </button>
                          {lead.status === 'new' && (
                            <button onClick={() => handleStatusChange(lead.id!, 'contacted')} data-hover className="p-2 rounded-lg bg-green-50 hover:bg-green-100 transition-colors">
                              <CheckCircle size={14} className="text-green-600" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm" onClick={() => setSelectedLead(null)}>
            <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <h3 className="text-xl font-bold text-gray-900 mb-6">تفاصيل العميل</h3>
              <div className="space-y-4">
                {[
                  { label: 'الاسم', value: selectedLead.name },
                  { label: 'البريد', value: selectedLead.email },
                  { label: 'الهاتف', value: selectedLead.phone },
                  { label: 'الخدمة', value: interestLabels[selectedLead.interest] || selectedLead.interest },
                  { label: 'الرسالة', value: selectedLead.message },
                  { label: 'المصدر', value: selectedLead.source },
                  { label: 'التاريخ', value: formatDate(selectedLead.createdAt) },
                ].map((item, i) => (
                  <div key={i} className="pb-3 border-b border-gray-100 last:border-0">
                    <p className="text-gray-400 text-xs mb-1">{item.label}</p>
                    <p className="text-gray-900 text-sm">{item.value || '-'}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-6">
                {selectedLead.status === 'new' && (
                  <button onClick={() => { handleStatusChange(selectedLead.id!, 'contacted'); setSelectedLead(null) }}
                    data-hover className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
                  >
                    تم التواصل
                  </button>
                )}
                <button onClick={() => setSelectedLead(null)} data-hover
                  className="flex-1 py-3 bg-gray-50 border border-gray-200 text-gray-600 rounded-xl text-sm hover:bg-gray-100 transition-colors"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
