'use client'

import { useState } from 'react'
import { Brain, TrendingUp, Code, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ServiceModal } from './ServiceModal'

const services = [
  {
    id: 1,
    title: 'AI Assistants',
    description: 'Custom LLM Agents trained on your data. Intelligent automation that understands your business context.',
    icon: Brain,
    size: 'large',
    gradient: 'from-[#6366F1] to-[#8B5CF6]',
    serviceValue: 'ai-assistants',
    benefits: [
      '24/7 customer support without hiring additional staff',
      'Instant responses to common queries, freeing up your team for complex tasks',
      'Consistent, accurate information delivered every time',
      'Personalized interactions based on customer history and preferences',
      'Reduced operational costs by automating repetitive conversations',
    ],
    features: [
      'Custom training on your business data',
      'Multi-channel deployment (web, chat, email)',
      'Natural language understanding',
      'Conversation analytics & insights',
      'Seamless human handoff',
      'Continuous learning & improvement',
    ],
    outcomes: ['70% faster response times', '50% cost reduction', '95% satisfaction rate'],
  },
  {
    id: 2,
    title: 'Social Media',
    description: 'Full-service growth strategy and content management.',
    icon: TrendingUp,
    size: 'medium',
    gradient: 'from-[#06B6D4] to-[#22D3EE]',
    serviceValue: 'social-media',
    benefits: [
      'Build a strong brand presence across all major platforms',
      'Engage your audience with consistent, high-quality content',
      'Increase lead generation through strategic campaigns',
      'Save hours of time with automated scheduling and management',
      'Stay ahead of competitors with trending content strategies',
    ],
    features: [
      'Content strategy & planning',
      'Post creation & scheduling',
      'Community management',
      'Analytics & performance tracking',
      'Influencer partnerships',
      'Paid advertising management',
    ],
    outcomes: ['3x engagement increase', '200% follower growth', '45% more leads'],
  },
  {
    id: 3,
    title: 'Web Development',
    description: 'High-performance websites built to convert.',
    icon: Code,
    size: 'medium',
    gradient: 'from-[#8B5CF6] to-[#A78BFA]',
    serviceValue: 'web-development',
    benefits: [
      'Convert more visitors into customers with optimized user experience',
      'Load speeds under 2 seconds for better SEO and user retention',
      'Mobile-first design ensures accessibility on all devices',
      'Secure, scalable architecture that grows with your business',
      'Easy content management without technical knowledge required',
    ],
    features: [
      'Custom responsive design',
      'SEO optimization',
      'Content management system',
      'E-commerce integration',
      'Performance optimization',
      'Security & SSL certificates',
    ],
    outcomes: ['3x conversion rate', '2s load time', '100% mobile-ready'],
  },
  {
    id: 4,
    title: 'AI Automation',
    description: 'Streamlining workflows with intelligent scripting. End-to-end process optimization powered by cutting-edge AI.',
    icon: Settings,
    size: 'large',
    gradient: 'from-[#22D3EE] to-[#06B6D4]',
    serviceValue: 'automation',
    benefits: [
      'Eliminate time-consuming manual tasks and human error',
      'Speed up processes from days to minutes',
      'Scale operations without proportionally increasing headcount',
      'Integrate disparate systems for seamless data flow',
      'Free your team to focus on high-value strategic work',
    ],
    features: [
      'Workflow analysis & mapping',
      'Custom automation scripts',
      'API integrations',
      'Data processing pipelines',
      'Monitoring & error handling',
      'Documentation & training',
    ],
    outcomes: ['90% task reduction', '20+ hours saved/week', '150K annual savings'],
  },
]

// Smooth scroll function
const scrollToContact = (serviceValue?: string) => {
  const element = document.getElementById('contact')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
    
    if (serviceValue) {
      sessionStorage.setItem('selectedService', serviceValue)
    }
  }
}

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleLearnMore = (service: typeof services[0]) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  return (
    <>
      <section id="services" className="relative py-24 sm:py-32">
        {/* Background */}
        <div className="absolute inset-0 grid-background opacity-50" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">Services</span>
            </h2>
            <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
              Comprehensive solutions designed to transform your operations and accelerate growth.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              const isLarge = service.size === 'large'
              
              return (
                <div
                  key={service.id}
                  className={cn(
                    'group relative rounded-2xl overflow-hidden transition-all duration-500',
                    'hover:scale-[1.02] hover:shadow-2xl',
                    isLarge && 'lg:col-span-2',
                    index === 0 && 'lg:col-span-2',
                    index === 3 && 'lg:col-span-2'
                  )}
                >
                  {/* Card Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-white/[0.01] rounded-2xl" />
                  
                  {/* Gradient Border Effect */}
                  <div className="absolute inset-0 rounded-2xl border border-white/[0.08] group-hover:border-[#6366F1]/30 transition-colors duration-500" />
                  
                  {/* Glow on Hover */}
                  <div className={cn(
                    'absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl pointer-events-none',
                    `bg-gradient-to-br ${service.gradient}`
                  )} style={{ transform: 'scale(0.8)', opacity: 0.1 }} />
                  
                  {/* Content */}
                  <div className="relative h-full min-h-[200px] sm:min-h-[240px] lg:min-h-[280px] p-6 sm:p-8 flex flex-col">
                    {/* Icon */}
                    <div className={cn(
                      'inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl mb-4 sm:mb-6',
                      `bg-gradient-to-br ${service.gradient}`
                    )}>
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 sm:mb-3">
                      {service.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed flex-grow">
                      {service.description}
                    </p>
                    
                    {/* Learn More Button */}
                    <div className="mt-4 sm:mt-6">
                      <button 
                        onClick={() => handleLearnMore(service)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors group/link cursor-pointer"
                      >
                        Learn more about benefits
                        <svg 
                          className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  {/* Decorative gradient corner */}
                  <div className={cn(
                    'absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity pointer-events-none',
                    `bg-gradient-to-br ${service.gradient}`
                  )} />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      <ServiceModal 
        service={selectedService}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGetStarted={() => scrollToContact(selectedService?.serviceValue)}
      />
    </>
  )
}
