'use client'

import { Shield, Server, Mail, ArrowUp } from 'lucide-react'
import Link from 'next/link'

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.03] mt-auto">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Data Safety Banner */}
        <div className="mb-12 p-6 rounded-2xl bg-gradient-to-r from-[#22C55E]/10 to-[#06B6D4]/5 border border-[#22C55E]/20">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#22C55E]/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#22C55E]" />
              </div>
              <div className="sm:hidden">
                <Server className="w-6 h-6 text-[#06B6D4]" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <h4 className="text-lg font-semibold text-white">Your Data is Safe With Us</h4>
              </div>
              <p className="text-sm text-[#94A3B8] max-w-2xl">
                All your data is stored on our <span className="text-[#22C55E] font-medium">private dedicated servers</span>. 
                We never share, sell, or compromise your information. Your business data remains yours — always.
              </p>
            </div>
            <div className="hidden sm:flex flex-shrink-0 items-center gap-3">
              <Server className="w-8 h-8 text-[#06B6D4]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 mb-4 cursor-pointer group"
            >
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#6366F1] to-[#06B6D4] opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-[2px] rounded-md bg-[#09090B] flex items-center justify-center">
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#6366F1] to-[#06B6D4] font-bold text-sm">D</span>
                </div>
              </div>
              <span className="text-white font-semibold">
                DAH<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">enterprise</span>
              </span>
            </button>
            <p className="text-sm text-[#64748B] max-w-xs mb-4">
              Operational excellence through precision engineering and AI-powered automation.
            </p>
            
            {/* Contact */}
            <button 
              onClick={() => {
                const element = document.getElementById('contact')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Contact Form
            </button>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  AI Assistants
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  Automation
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  Web Development
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  Social Media
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  Our Values
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/privacy"
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  href="/terms"
                  className="text-sm text-[#64748B] hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.03]">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#475569]">
              © {currentYear} DAHenterprise. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-[#475569]">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-[#22C55E]" />
                Private Servers
              </span>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                Back to top
                <ArrowUp className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
