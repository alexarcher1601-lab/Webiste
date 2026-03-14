'use client'

import { X, Check, ArrowRight } from 'lucide-react'

interface ServiceModalProps {
  service: {
    id: number
    title: string
    description: string
    icon: React.ElementType
    gradient: string
    benefits: string[]
    features: string[]
    outcomes: string[]
  } | null
  isOpen: boolean
  onClose: () => void
  onGetStarted: () => void
}

export function ServiceModal({ service, isOpen, onClose, onGetStarted }: ServiceModalProps) {
  if (!isOpen || !service) return null

  const Icon = service.icon

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0F172A] border border-white/10 shadow-2xl">
        {/* Header */}
        <div className={`relative p-6 sm:p-8 bg-gradient-to-br ${service.gradient} bg-opacity-10`}>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">{service.title}</h2>
              <p className="text-[#94A3B8] mt-1">{service.description}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Benefits */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center text-sm">✨</span>
              How It Benefits You
            </h3>
            <ul className="space-y-3">
              {service.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3 text-[#94A3B8]">
                  <Check className="w-5 h-5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center text-sm">⚡</span>
              What&apos;s Included
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {service.features.map((feature, index) => (
                <div 
                  key={index}
                  className="p-3 rounded-lg bg-white/5 border border-white/10 text-[#94A3B8] text-sm"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Outcomes */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center text-sm">🎯</span>
              Expected Outcomes
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.outcomes.map((outcome, index) => (
                <span 
                  key={index}
                  className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${service.gradient} text-white`}
                >
                  {outcome}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 sm:p-8 border-t border-white/10">
          <button
            onClick={() => {
              onClose()
              onGetStarted()
            }}
            className="w-full sm:w-auto group relative px-8 py-4 rounded-full text-base font-medium text-white overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#6366F1] to-[#06B6D4] rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#818CF8] to-[#22D3EE] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              Get Started with {service.title}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
