'use client'

import { Shield, Server, Lock, Sparkles, Check } from 'lucide-react'

const values = [
  {
    title: 'Client-First',
    description: 'Your success drives every decision we make.',
  },
  {
    title: 'Precision',
    description: 'Tailored solutions, not one-size-fits-all.',
  },
  {
    title: 'Transparency',
    description: 'Clear communication at every step.',
  },
  {
    title: 'Innovation',
    description: 'Cutting-edge technology, practical application.',
  },
  {
    title: 'Results',
    description: 'Measurable impact on your business.',
  },
  {
    title: 'Security',
    description: 'Your data is always protected.',
  },
]

const dataSafetyPoints = [
  'Stored on private dedicated servers',
  'Never shared with third parties',
  'Encrypted at rest and in transit',
  'You own 100% of your data',
]

export function Values() {
  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-white/[0.03]">
      {/* Background */}
      <div className="absolute inset-0 bg-[#09090B]" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#6366F1]/10 to-[#06B6D4]/10 border border-[#6366F1]/20 mb-6">
            <Sparkles className="w-4 h-4 text-[#6366F1]" />
            <span className="text-sm font-medium text-[#94A3B8]">Our Core Values</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            The Values That <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">Drive Us</span>
          </h2>
          
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            We&apos;re guided by principles that ensure we deliver excellence in every project we undertake.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="relative p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#6366F1]/30 transition-all duration-300 group"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#6366F1]/10 to-[#06B6D4]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                <h3 className="text-base font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-[#94A3B8]">{value.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Data Safety Emphasis - PROMINENT */}
        <div className="relative">
          <div className="relative p-8 md:p-12 rounded-2xl bg-gradient-to-r from-[#6366F1]/10 to-[#06B6D4]/5 border border-[#6366F1]/20 overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366F1]/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#06B6D4]/20 rounded-full blur-3xl" />
            
            <div className="relative flex flex-col lg:flex-row items-center gap-8">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6366F1]/20 to-[#06B6D4]/20 flex items-center justify-center border border-[#6366F1]/30">
                  <Shield className="w-10 h-10 text-[#06B6D4]" />
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                  <Lock className="w-5 h-5 text-[#22C55E]" />
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    Your Data Safety is Our Priority
                  </h3>
                </div>
                <p className="text-[#94A3B8] mb-6 max-w-2xl">
                  We understand the importance of your business data. That&apos;s why we store all client information on our 
                  <span className="text-[#06B6D4] font-semibold"> private, dedicated servers </span> 
                  with enterprise-grade security measures.
                </p>
                
                {/* Data safety points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {dataSafetyPoints.map((point, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#22C55E]/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-[#22C55E]" />
                      </div>
                      <span className="text-sm text-[#CBD5E1]">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Server illustration */}
              <div className="hidden xl:flex flex-shrink-0">
                <div className="relative">
                  <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-[#18181B] to-[#0A0A0C] border border-[#27272A] flex items-center justify-center">
                    <Server className="w-12 h-12 text-[#6366F1]" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#22C55E] flex items-center justify-center animate-pulse">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
