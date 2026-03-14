'use client'

import { useState } from 'react'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong')
      }

      setStatus('success')
      setMessage(data.message)
      setEmail('')
      
      setTimeout(() => {
        setStatus('idle')
        setMessage('')
      }, 5000)
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Failed to subscribe')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex items-center gap-2 text-[#06B6D4]">
        <CheckCircle className="w-5 h-5" />
        <span className="text-sm">{message}</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter your email"
          className="w-full px-5 py-3 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="group relative px-6 py-3 rounded-full text-sm font-medium text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#6366F1] to-[#06B6D4] rounded-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#818CF8] to-[#22D3EE] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="relative z-10 flex items-center justify-center gap-2">
          {status === 'loading' ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            'Subscribe'
          )}
        </span>
      </button>
      
      {status === 'error' && (
        <div className="absolute -bottom-6 left-0 flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="w-4 h-4" />
          {message}
        </div>
      )}
    </form>
  )
}
