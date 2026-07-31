import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import Reveal from '../components/Reveal'
import { Sparkles, Send, Bot, User } from 'lucide-react'

export default function AIAdvisor() {
  const { t } = useTranslation()
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'مرحباً! أنا مساعدك العقاري الذكي. كيف يمكنني مساعدتك اليوم؟' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'bot',
        content: 'شكراً لسؤالك! بناءً على احتياجاتك، أنصحك بالاطلاع على عقاراتنا في منطقة السالمية وحولي. هل تريد المزيد من التفاصيل؟'
      }])
      setLoading(false)
    }, 1500)
  }

  return (
    <>
      <Helmet>
        <title>المستشار العقاري الذكي | أكشن للعقارات</title>
        <meta name="description" content="احصل على نصائح عقارية من الذكاء الاصطناعي" />
      </Helmet>

      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=70&auto=format" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/25" /><div className="aurora" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="gold-line" />
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-blue-600 text-xs font-bold tracking-[0.3em] uppercase">ذكاء اصطناعي</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              المستشار <span className="text-gold">الذكي</span>
            </h1>
            <p className="text-white/60 text-lg max-w-3xl">احصل على نصائح عقارية مخصصة من الذكاء الاصطناعي</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <Reveal>
            <div className="glass-card rounded-2xl overflow-hidden" style={{ height: '600px' }}>
              <div className="p-6 border-b border-slate-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">المستشار العقاري الذكي</p>
                  <p className="text-blue-600/70 text-xs">مدعوم بالذكاء الاصطناعي</p>
                </div>
                <div className="mr-auto flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-blue-600/70 text-xs">متصل</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ height: '480px' }}>
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      m.role === 'bot' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {m.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
                    </div>
                    <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                        : 'bg-slate-100 border border-slate-200 text-slate-700'
                    }`}>
                      {m.content}
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                      <Bot size={16} className="text-blue-600" />
                    </div>
                    <div className="px-4 py-3 rounded-2xl bg-slate-100 border border-slate-200">
                      <div className="flex gap-1">
                        {[0, 1, 2].map(i => (
                          <motion.span key={i} className="w-1.5 h-1.5 rounded-full bg-blue-400"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    placeholder="اكتب سؤالك هنا..."
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500/30 transition-colors"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || loading}
                    className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white flex items-center justify-center hover:shadow-lg hover:shadow-blue-500/20 transition-all disabled:opacity-30"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
