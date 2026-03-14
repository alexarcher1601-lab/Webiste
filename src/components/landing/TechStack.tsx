'use client'

const technologies = [
  { name: 'OpenAI', logo: 'OpenAI' },
  { name: 'Vercel', logo: 'Vercel' },
  { name: 'Python', logo: 'Python' },
  { name: 'React', logo: 'React' },
  { name: 'TypeScript', logo: 'TypeScript' },
  { name: 'Node.js', logo: 'Node.js' },
]

export function TechStack() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <p className="text-center text-sm text-[#94A3B8] uppercase tracking-wider mb-8 sm:mb-12">
          Powered by Industry-Leading Technologies
        </p>
        
        {/* Tech Logos */}
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 lg:gap-16">
          {technologies.map((tech) => (
            <div 
              key={tech.name}
              className="group flex items-center justify-center"
            >
              <div className="relative px-4 py-2">
                {/* Grayscale text logo that brightens on hover */}
                <span className="text-xl sm:text-2xl font-semibold text-[#475569] group-hover:text-[#94A3B8] transition-colors duration-300">
                  {tech.logo}
                </span>
                
                {/* Subtle underline on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6366F1] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
        
        {/* Decorative line */}
        <div className="mt-12 sm:mt-16 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </section>
  )
}
