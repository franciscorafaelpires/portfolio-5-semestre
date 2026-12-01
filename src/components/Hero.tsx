import { personal } from "../data/portfolio"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 overflow-hidden">
      {/* Mesh gradient background */}
      <div className="hero-mesh" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
        {/* Avatar with glow ring */}
        <div className="animate-scale-in mb-6 sm:mb-8 relative">
          <div
            className="absolute -inset-1 rounded-full opacity-60"
            style={{
              background: "linear-gradient(135deg, var(--gradient-from), var(--gradient-to))",
              filter: "blur(8px)",
            }}
          />
          <img
            src={`${import.meta.env.BASE_URL}fotoPerf.jpeg`}
            alt={personal.name}
            className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full object-cover border-2 border-bg"
          />
        </div>

        {/* Status badge */}
        <div className="animate-fade-in-up delay-100 mb-5 sm:mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-border bg-surface text-muted">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Disponível para oportunidades
          </span>
        </div>

        {/* Name */}
        <h1 className="animate-fade-in-up delay-200 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-3 sm:mb-4 text-center leading-tight tracking-tight">
          {personal.name}
        </h1>

        {/* Role with gradient */}
        <p className="animate-fade-in-up delay-300 text-lg sm:text-xl md:text-2xl font-semibold gradient-text mb-4 sm:mb-5 text-center">
          {personal.role}
        </p>

        {/* Bio */}
        <p className="animate-fade-in-up delay-400 text-sm sm:text-base md:text-lg text-muted text-center max-w-md leading-relaxed mb-8 sm:mb-10">
          {personal.bio}
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-500 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-6 py-3 rounded-xl font-medium text-sm sm:text-base text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-lg active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, var(--gradient-from), var(--gradient-to))" }}
          >
            Ver Projetos
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-6 py-3 rounded-xl font-medium text-sm sm:text-base text-primary border border-border bg-surface hover:bg-surface-hover hover:border-accent transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            Fale Comigo
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-scroll-hint text-muted">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5" />
          <path d="M7 6l5 5 5-5" />
        </svg>
      </div>
    </section>
  )
}
