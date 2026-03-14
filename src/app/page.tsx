import { Navigation, Hero, TrustBanner, Stats, Services, HowItWorks, Values, TechStack, CTASection, Footer } from '@/components/landing'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-white overflow-x-hidden flex flex-col">
      {/* Navigation */}
      <Navigation />
      
      {/* Trust Banner - Data Safety at Top */}
      <TrustBanner />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Stats Section */}
      <Stats />
      
      {/* Services Section */}
      <Services />
      
      {/* How It Works */}
      <HowItWorks />
      
      {/* Values & Data Safety */}
      <Values />
      
      {/* Tech Stack */}
      <TechStack />
      
      {/* CTA Section */}
      <CTASection />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
