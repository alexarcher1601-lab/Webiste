'use client'

import { Shield, Server, Lock, Award } from 'lucide-react'

const trustItems = [
  {
    icon: Shield,
    text: 'Enterprise Security',
  },
  {
    icon: Server,
    text: 'Private Servers',
  },
  {
    icon: Lock,
    text: 'Your Data Protected',
  },
  {
    icon: Award,
    text: '99.9% Uptime',
  },
]

export function TrustBanner() {
  return (
    <div className="relative bg-gradient-to-r from-[#6366F1]/10 via-[#09090B] to-[#06B6D4]/10 border-b border-white/5 mt-16 md:mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {trustItems.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-2.5"
            >
              <item.icon className="w-4 h-4 text-[#06B6D4]" strokeWidth={1.5} />
              <span className="text-sm text-[#94A3B8] font-medium">{item.text}</span>
              {index < trustItems.length - 1 && (
                <div className="hidden sm:block w-1 h-1 rounded-full bg-white/10 ml-8" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
