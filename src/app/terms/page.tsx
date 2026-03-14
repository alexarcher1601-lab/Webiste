'use client'

import { FileText, Server, ArrowLeft, Scale, Briefcase, CreditCard, AlertTriangle, MessageSquare, RefreshCw } from 'lucide-react'
import Link from 'next/link'

export default function TermsConditions() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6366F1]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#06B6D4]/10 rounded-full blur-[100px]" />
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
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Terms & Conditions</h1>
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
                All client data is hosted on our secure private infrastructure with full data ownership guaranteed.
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8 text-[#CBD5E1]">
          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#6366F1]" />
              1. Services
            </h2>
            <p className="mb-4">
              DAHenterprise provides AI-powered automation, web development, and digital marketing services. By engaging our services, you agree to these terms:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>Services will be delivered as outlined in your service agreement</li>
              <li>Project timelines are estimates and may vary based on complexity</li>
              <li>We reserve the right to modify service offerings with notice</li>
              <li>All deliverables remain our property until full payment is received</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#06B6D4]" />
              2. Payment Terms
            </h2>
            <p className="mb-4">
              Payment terms are as follows:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>A deposit may be required before work begins</li>
              <li>Payment schedules will be outlined in your service agreement</li>
              <li>Late payments may incur additional fees</li>
              <li>All fees are non-refundable unless otherwise stated</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Server className="w-5 h-5 text-[#22C55E]" />
              3. Data Ownership & Security
            </h2>
            <p className="mb-4">
              <span className="text-[#22C55E] font-medium">All client data is stored on our private dedicated servers.</span> We guarantee:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>Full ownership of your data remains with you</li>
              <li>We will not sell, share, or lease your data to third parties</li>
              <li>Data is encrypted and protected with enterprise-grade security</li>
              <li>You may request data export or deletion at any time</li>
              <li>Upon project completion, data can be transferred or deleted per your request</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-[#6366F1]" />
              4. Revisions & Changes
            </h2>
            <p className="mb-4">
              Our revision policy includes:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>A defined number of revisions included in each project</li>
              <li>Additional revisions may incur extra charges</li>
              <li>Change requests must be submitted in writing</li>
              <li>Scope changes may affect project timeline and cost</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#EAB308]" />
              5. Limitation of Liability
            </h2>
            <p>
              DAHenterprise shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. Our total liability shall not exceed the amount paid for the specific service in question.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#06B6D4]" />
              6. Intellectual Property
            </h2>
            <p className="mb-4">
              Unless otherwise agreed in writing:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-[#94A3B8]">
              <li>Custom work created for you becomes your property upon full payment</li>
              <li>We retain rights to our proprietary tools, frameworks, and methodologies</li>
              <li>Third-party components remain subject to their respective licenses</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#6366F1]" />
              7. Contact Us
            </h2>
            <p className="mb-4">
              For questions about these Terms & Conditions, please reach out through our contact form:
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
