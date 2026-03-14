'use client'

import { useEffect, useRef, useState } from 'react'
import { ContactForm } from './ContactForm'
import { NewsletterForm } from './NewsletterForm'

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<'contact' | 'newsletter'>('contact')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={ref}
          className={`relative overflow-hidden rounded-3xl transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#6366F1]/20 via-[#0F172A] to-[#06B6D4]/20 pointer-events-none" />
          
          {/* Grid overlay */}
          <div className="absolute inset-0 grid-background opacity-30 pointer-events-none" />
          
          {/* Glowing orbs - with pointer-events-none to not block form inputs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#6366F1]/30 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 animate-orb-1 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#06B6D4]/30 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 animate-orb-2 pointer-events-none" />
          
          {/* Content */}
          <div className="relative px-6 py-16 sm:px-12 sm:py-24">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left side - Text */}
              <div className="text-center lg:text-left">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                  Ready to Transform
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">
                    Your Operations?
                  </span>
                </h2>
                
                <p className="text-lg sm:text-xl text-[#94A3B8] max-w-xl mx-auto lg:mx-0 mb-8">
                  Join hundreds of companies already leveraging AI and automation to scale their business.
                </p>

                {/* Trust indicators */}
                <div className="flex flex-col gap-4 text-left max-w-md mx-auto lg:mx-0">
                  <div className="flex items-center gap-3 text-[#94A3B8]">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>No commitment required</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#94A3B8]">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>Free initial assessment</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#94A3B8]">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>Results within 30 days</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#22C55E]">
                    <div className="w-8 h-8 rounded-full bg-[#22C55E]/20 flex items-center justify-center flex-shrink-0 border border-[#22C55E]/30">
                      <svg className="w-4 h-4 text-[#22C55E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <span className="font-medium">Data stored on private servers</span>
                  </div>
                </div>

                {/* Newsletter signup - visible on larger screens */}
                <div className="hidden lg:block mt-10 pt-8 border-t border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Stay Updated
                  </h3>
                  <p className="text-sm text-[#64748B] mb-4">
                    Get the latest on AI automation and industry insights.
                  </p>
                  <NewsletterForm />
                </div>
              </div>

              {/* Right side - Form */}
              <div className="relative glass-card rounded-2xl p-6 sm:p-8 border border-white/10">
                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setActiveTab('contact')}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                      activeTab === 'contact'
                        ? 'bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white'
                        : 'bg-white/5 text-[#94A3B8] hover:text-white hover:bg-white/10'
                    }`}
                  >
                    Get in Touch
                  </button>
                  <button
                    onClick={() => setActiveTab('newsletter')}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                      activeTab === 'newsletter'
                        ? 'bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white'
                        : 'bg-white/5 text-[#94A3B8] hover:text-white hover:bg-white/10'
                    }`}
                  >
                    Newsletter
                  </button>
                </div>

                {/* Form Content */}
                {activeTab === 'contact' ? (
                  <ContactForm />
                ) : (
                  <div className="py-8">
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Subscribe to Our Newsletter
                    </h3>
                    <p className="text-[#94A3B8] mb-6">
                      Get weekly insights on AI, automation, and digital transformation delivered to your inbox.
                    </p>
                    <NewsletterForm />
                  </div>
                )}
              </div>
            </div>

            {/* Newsletter signup - visible on mobile */}
            <div className="lg:hidden mt-12 pt-8 border-t border-white/10 text-center">
              <h3 className="text-lg font-semibold text-white mb-3">
                Stay Updated
              </h3>
              <p className="text-sm text-[#64748B] mb-4 max-w-md mx-auto">
                Get the latest on AI automation and industry insights.
              </p>
              <div className="max-w-md mx-auto">
                <NewsletterForm />
              </div>
            </div>
          </div>
          
          {/* Border */}
          <div className="absolute inset-0 rounded-3xl border border-white/10 pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
