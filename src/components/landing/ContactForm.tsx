'use client'

import { useState, useEffect } from 'react'
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

const services = [
  { value: 'ai-assistants', label: 'AI Assistants' },
  { value: 'automation', label: 'AI Automation' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'other', label: 'Other / Not Sure' },
]

interface ContactFormProps {
  variant?: 'default' | 'compact'
  onSuccess?: () => void
}

export function ContactForm({ variant = 'default', onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Read selected service from sessionStorage on mount
  useEffect(() => {
    const selectedService = sessionStorage.getItem('selectedService')
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }))
      sessionStorage.removeItem('selectedService') // Clear after reading
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong')
      }

      setStatus('success')
      setFormData({ name: '', email: '', company: '', service: '', message: '' })
      onSuccess?.()
      
      // Reset success state after 5 seconds
      setTimeout(() => setStatus('idle'), 5000)
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Failed to submit form')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center mb-4">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
        <p className="text-[#94A3B8]">We&apos;ll get back to you within 24 hours.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {variant === 'default' ? (
        // Full form layout
        <>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#94A3B8] mb-2">
                Name *
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                autoComplete="name"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[#94A3B8] mb-2">
                Email *
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@company.com"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-company" className="block text-sm font-medium text-[#94A3B8] mb-2">
                Company
              </label>
              <input
                type="text"
                id="contact-company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Inc."
                autoComplete="organization"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all"
              />
            </div>
            <div>
              <label htmlFor="contact-service" className="block text-sm font-medium text-[#94A3B8] mb-2">
                Service Interested In
              </label>
              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all appearance-none cursor-pointer"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              >
                <option value="" className="bg-[#0F172A] text-white">Select a service</option>
                {services.map(service => (
                  <option key={service.value} value={service.value} className="bg-[#0F172A] text-white">
                    {service.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#94A3B8] mb-2">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us about your project or needs..."
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all resize-none"
            />
          </div>
        </>
      ) : (
        // Compact form layout
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            autoComplete="name"
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Your email"
            autoComplete="email"
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-[#6366F1] focus:outline-none focus:ring-1 focus:ring-[#6366F1] transition-all"
          />
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="w-4 h-4" />
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full sm:w-auto group relative px-8 py-4 rounded-full text-base font-medium text-white overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#6366F1] to-[#06B6D4] rounded-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#818CF8] to-[#22D3EE] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="relative z-10 flex items-center justify-center gap-2">
          {status === 'loading' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </span>
      </button>
    </form>
  )
}
