import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../firebase/auth'
import { Lock, Mail } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/admin/dashboard')
    } catch {
      setError('بيانات الدخول غير صحيحة')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <img src="/arec-logo.png" alt="AREC" className="h-16 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">لوحة التحكم</h1>
          <p className="text-gray-400 text-sm">أكشن للعقارات</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="relative">
            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="البريد الإلكتروني"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-11 pl-4 py-3.5 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
            />
          </div>
          <div className="relative">
            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              placeholder="كلمة المرور"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pr-11 pl-4 py-3.5 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-colors"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm bg-red-50 border border-red-100 rounded-xl p-3">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            data-hover
            className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50"
          >
            {loading ? 'جاري الدخول...' : 'دخول'}
          </button>
        </form>
      </div>
    </div>
  )
}
