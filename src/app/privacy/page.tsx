'use client'

import { Shield, Server, ArrowLeft, Lock, Database, Eye, UserCheck, MessageSquare } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#06B6D4]/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-[#94A3B8] hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Privacy Policy</h1>
          </div>
          <p className="text-[#94A3B8] text-lg">
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

        {/* Data Safety Banner */}
        <div className="mb-12 p-6 rounded-2xl bg-gradient-to-r from-[#22C55E]/10 to-[#06B6D4]/5 border border-[#22C55E]/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#22C55E]/20 flex items-center justify-center flex-shrink-0">
              <Server className="w-6 h-6 text-[#22C55E]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Your Data is Stored on Private Servers</h3>
              <p className="text-sm text-[#94A3B8]">
                We use dedicated private servers for all data storage. Your information is never shared with third parties.
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8 text-[#CBD5E1]">
          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#6366F1]" />
              1. Information We Collect
            </h2>
            <p className="mb-4">
              At DAHenterprise, we collect information you provide directly to us, including:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>Name, email address, and contact information when you reach out to us</li>
              <li>Business information provided during consultations or service inquiries</li>
              <li>Communication data when you interact with our services</li>
              <li>Technical information about how you use our website and services</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-[#06B6D4]" />
              2. How We Store Your Data
            </h2>
            <p className="mb-4">
              <span className="text-[#22C55E] font-medium">All data is stored on our private dedicated servers.</span> We do not use shared hosting or public cloud services for sensitive data storage. This ensures:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>Complete control over data access and security</li>
              <li>No third-party access to your information</li>
              <li>Enhanced protection against data breaches</li>
              <li>Compliance with industry security standards</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#6366F1]" />
              3. How We Use Your Information
            </h2>
            <p className="mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>Provide, maintain, and improve our services</li>
              <li>Communicate with you about services, updates, and support</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, investigate, and prevent fraudulent transactions and abuse</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#06B6D4]" />
              4. Your Rights
            </h2>
            <p className="mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>Access and receive a copy of your personal data</li>
              <li>Request correction or deletion of your personal data</li>
              <li>Object to or restrict processing of your personal data</li>
              <li>Request data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#22C55E]" />
              5. Data Security
            </h2>
            <p>
              We implement industry-standard security measures including encryption, secure servers, and regular security audits to protect your data. Our private server infrastructure provides an additional layer of security beyond typical cloud-hosted solutions.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#6366F1]" />
              6. Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy, please reach out through our contact form:
            </p>
            <Link 
              href="/#contact" 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <MessageSquare className="w-4 h-4" />
              Go to Contact Form
            </Link>
          </section>
        </div>

        {/* Footer Links */}
        <div className="mt-16 pt-8 border-t border-white/[0.03]">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link href="/" className="text-sm text-[#64748B] hover:text-white transition-colors">
              DAHenterprise
            </Link>
            <div className="flex items-center gap-6 text-sm text-[#64748B]">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
