'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageSquare, Settings, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We analyze your workflows, identify automation opportunities, and understand your unique business needs.',
    icon: MessageSquare,
    gradient: 'from-[#6366F1] to-[#8B5CF6]',
  },
  {
    number: '02',
    title: 'Build',
    description: 'Our team engineers custom AI solutions and automation pipelines tailored to your specific requirements.',
    icon: Settings,
    gradient: 'from-[#8B5CF6] to-[#06B6D4]',
  },
  {
    number: '03',
    title: 'Scale',
    description: 'We deploy, monitor, and optimize your solutions, ensuring continuous improvement and growth.',
    icon: Rocket,
    gradient: 'from-[#06B6D4] to-[#22D3EE]',
  },
]

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const Icon = step.icon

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
    <div 
      ref={ref}
      className={`relative transition-all duration-700 ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Connector line */}
      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute top-1/2 left-full w-full h-px bg-gradient-to-r from-white/20 to-transparent z-0" style={{ width: 'calc(100% - 60px)', left: 'calc(50% + 60px)' }} />
      )}
      
      <div className="relative group">
        {/* Card */}
        <div className="relative p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-[#6366F1]/30 transition-all duration-500 hover:shadow-xl hover:shadow-[#6366F1]/5">
          {/* Step number */}
          <div className={`absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
            {step.number}
          </div>
          
          {/* Icon */}
          <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} mb-6 mt-2`}>
            <Icon className="w-7 h-7 text-white" />
          </div>
          
          {/* Content */}
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
            {step.title}
          </h3>
          <p className="text-[#94A3B8] leading-relaxed">
            {step.description}
          </p>
        </div>
        
        {/* Glow effect on hover */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`} />
      </div>
    </div>
  )
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-background opacity-30" />
      
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#6366F1]/10 to-[#06B6D4]/10 blur-3xl pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 sm:mb-20 transition-all duration-700 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-sm font-medium text-[#06B6D4] uppercase tracking-wider mb-4">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">Works</span>
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            A streamlined approach to transforming your operations with AI and automation.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
