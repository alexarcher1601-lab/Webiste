'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Sparkles, Zap, Shield, TrendingUp } from 'lucide-react'

const reviews = [
  {
    quote: "Their AI solution saves us 20+ hours every week. Game-changing for our team.",
    author: "James Davidson",
    title: "CEO, TechFlow Inc.",
    initials: "JD",
  },
  {
    quote: "Automation cut our processing time by 80%. ROI was immediate.",
    author: "Sarah Chen",
    title: "CTO, DataDrive Labs",
    initials: "SC",
  },
  {
    quote: "Triple our engagement in 3 months. Incredible results.",
    author: "Michael Torres",
    title: "Marketing Director, BrandScale",
    initials: "MT",
  },
  {
    quote: "Best decision we made this year. Saved us $150K annually.",
    author: "Lisa Montgomery",
    title: "VP Operations, FinanceHub",
    initials: "LM",
  },
  {
    quote: "Professional team, precise delivery. The AI agent became indispensable.",
    author: "Robert Kim",
    title: "Product Manager, InnovateTech",
    initials: "RK",
  },
  {
    quote: "Outstanding automation work. Reduced manual tasks by 90%.",
    author: "Chris Anderson",
    title: "COO, ScaleUp Ventures",
    initials: "CA",
  },
  {
    quote: "The web platform they built converts at 3x industry average.",
    author: "Emily Watson",
    title: "Founder, GrowthStack",
    initials: "EW",
  },
  {
    quote: "Their AI assistant handles 70% of inquiries automatically.",
    author: "David Park",
    title: "Operations Lead, ServiCore",
    initials: "DP",
  },
  {
    quote: "True partners in growth. Their precision approach is unmatched.",
    author: "Amanda Brooks",
    title: "Director, ClientFirst Solutions",
    initials: "AB",
  },
]

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

// Node positions
const nodes = [
  { cx: 25, cy: 30 },
  { cx: 50, cy: 20 },
  { cx: 75, cy: 35 },
  { cx: 20, cy: 55 },
  { cx: 50, cy: 50 },
  { cx: 80, cy: 60 },
  { cx: 30, cy: 75 },
  { cx: 55, cy: 80 },
  { cx: 75, cy: 70 },
]

// Connections
const connections = [
  [0, 1], [1, 2], [0, 3], [3, 4], [1, 4], [4, 2], [2, 5], [4, 5],
  [4, 6], [6, 7], [7, 8], [8, 5]
]

const floatingIcons = [
  { Icon: Zap, delay: '0s', x: '10%', y: '20%' },
  { Icon: Shield, delay: '2s', x: '85%', y: '15%' },
  { Icon: TrendingUp, delay: '4s', x: '90%', y: '70%' },
  { Icon: Sparkles, delay: '6s', x: '5%', y: '75%' },
]

export function Hero() {
  const [activeNode, setActiveNode] = useState(0)
  const [currentReview, setCurrentReview] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })

  // Cycle through nodes and reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 9)
      setIsTransitioning(true)
      setCurrentReview((prev) => (prev + 1) % reviews.length)
      
      setTimeout(() => setIsTransitioning(false), 300)
    }, 3500)
    
    return () => clearInterval(interval)
  }, [])

  // Mouse tracking for 3D effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const review = reviews[currentReview]

  // SVG elements
  const svgNodes = nodes.map((node, index) => {
    const isActive = activeNode === index
    const radius = index === 4 ? 6 : (isActive ? 5 : 3)
    
    return (
      <g key={index}>
        {/* Glow effect for active nodes */}
        {isActive && (
          <circle 
            cx={node.cx} 
            cy={node.cy} 
            r={12}
            fill="url(#activeGlow)"
            className="animate-pulse"
          />
        )}
        <circle 
          cx={node.cx} 
          cy={node.cy} 
          r={radius} 
          fill={isActive ? "#fff" : "#6366F1"}
          className="transition-all duration-300"
          style={{ filter: isActive ? 'drop-shadow(0 0 8px #6366F1)' : 'none' }}
        />
      </g>
    )
  })

  const svgConnections = connections.map(([from, to], index) => {
    const fromNode = nodes[from]
    const toNode = nodes[to]
    const isActive = activeNode === from || activeNode === to
    
    return (
      <line 
        key={index}
        x1={fromNode.cx} 
        y1={fromNode.cy} 
        x2={toNode.cx} 
        y2={toNode.cy} 
        stroke={isActive ? "#6366F1" : "#27272A"}
        strokeWidth={isActive ? "2" : "1"}
        className="transition-all duration-300"
        style={{ filter: isActive ? 'drop-shadow(0 0 4px #6366F1)' : 'none' }}
      />
    )
  })

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[#09090B]" />
      
      {/* Dynamic gradient orbs */}
      <div 
        className="absolute w-[800px] h-[800px] rounded-full opacity-30 blur-3xl transition-transform duration-1000 ease-out"
        style={{
          background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)',
          transform: `translate(${(mousePos.x - 0.5) * 100}px, ${(mousePos.y - 0.5) * 100}px)`,
          left: '20%',
          top: '10%',
        }}
      />
      <div 
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl transition-transform duration-1000 ease-out"
        style={{
          background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)',
          transform: `translate(${(mousePos.x - 0.5) * -80}px, ${(mousePos.y - 0.5) * -80}px)`,
          right: '10%',
          bottom: '20%',
        }}
      />
      
      {/* Floating icons */}
      {floatingIcons.map(({ Icon, delay, x, y }, index) => (
        <div
          key={index}
          className="absolute animate-float opacity-10"
          style={{ 
            left: x, 
            top: y,
            animationDelay: delay,
          }}
        >
          <Icon className="w-8 h-8 text-white" />
        </div>
      ))}
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#6366F1]/10 to-[#06B6D4]/10 border border-[#6366F1]/20 mb-8">
              <Sparkles className="w-4 h-4 text-[#06B6D4]" />
              <span className="text-sm font-medium text-[#94A3B8]">AI-Powered Solutions</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
              Operational
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#06B6D4]">
                Excellence,
              </span>
              <br />
              Automated.
            </h1>
            
            <p className="text-lg sm:text-xl text-[#94A3B8] max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
              We build AI Assistants, deploy Automation, and scale your Digital Presence — all tailored to your business needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => scrollToSection('contact')}
                className="group relative px-8 py-4 rounded-xl text-base font-medium text-white overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#6366F1] to-[#06B6D4] rounded-xl" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#818CF8] to-[#22D3EE] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="px-8 py-4 rounded-xl text-base font-medium text-white border border-white/20 hover:border-[#6366F1]/50 hover:bg-white/5 transition-all duration-300 cursor-pointer backdrop-blur-sm"
              >
                View Services
              </button>
            </div>
          </div>

          {/* 3D Circle Visual with Reviews */}
          <div className="relative flex items-center justify-center perspective-1000">
            <div 
              className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] transition-transform duration-300 ease-out"
              style={{
                transform: `rotateY(${(mousePos.x - 0.5) * 10}deg) rotateX(${(mousePos.y - 0.5) * -10}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#6366F1]/20 to-[#06B6D4]/20 blur-2xl animate-pulse" />
              
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6366F1]/30 to-[#06B6D4]/30 p-[1px]">
                <div className="w-full h-full rounded-full bg-[#09090B]" />
              </div>
              
              {/* Spinning ring */}
              <div className="absolute -inset-2 rounded-full border border-dashed border-[#6366F1]/30 animate-spin-slow" />
              
              {/* Inner circle */}
              <div className="absolute inset-8 sm:inset-10 rounded-full bg-gradient-to-br from-[#18181B] to-[#0A0A0C] border border-[#27272A] shadow-2xl overflow-hidden">
                {/* Neural network SVG */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none">
                  <defs>
                    <radialGradient id="activeGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#6366F1" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  
                  {/* Connections */}
                  {svgConnections}
                  
                  {/* Nodes */}
                  {svgNodes}
                </svg>
                
                {/* Center logo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#6366F1] to-[#06B6D4] p-[2px] rotate-45 transform">
                      <div className="w-full h-full rounded-2xl bg-[#0A0A0C] flex items-center justify-center">
                        <span className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#6366F1] to-[#06B6D4] -rotate-45">D</span>
                      </div>
                    </div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className="text-xs text-[#52525B] uppercase tracking-widest">AI Powered</span>
                    </div>
                  </div>
                </div>
                
                {/* Glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              </div>

              {/* Review Card */}
              <div 
                className="absolute -bottom-8 sm:bottom-0 -left-8 sm:-left-12 lg:-left-20 max-w-[280px] sm:max-w-[300px]"
                style={{ transform: 'translateZ(50px)' }}
              >
                <div className="bg-gradient-to-br from-[#18181B] to-[#0A0A0C] rounded-2xl border border-[#27272A] p-5 sm:p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
                  {/* Stars */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-[#06B6D4]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <div className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
                    <p className="text-sm sm:text-base text-white/90 mb-4 leading-relaxed min-h-[60px]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    
                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#06B6D4] flex items-center justify-center text-white font-semibold text-sm shadow-lg shadow-[#6366F1]/30">
                        {review.initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{review.author}</p>
                        <p className="text-xs text-[#64748B]">{review.title}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Progress dots */}
                  <div className="flex gap-2 mt-5 justify-center">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div 
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === currentReview % 5 
                            ? 'w-6 bg-gradient-to-r from-[#6366F1] to-[#06B6D4]' 
                            : 'w-1.5 bg-[#27272A]'
                        }`}
                      />
                    ))}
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
