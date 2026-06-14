import { useState, useEffect } from "react"
import { personal } from "../data/portfolio"
import { ThemeToggle } from "./ThemeToggle"

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between">
        <button
          onClick={() => scrollTo("hero")}
          className="font-bold text-lg text-primary hover:text-accent transition-colors"
        >
          <span className="gradient-text">&lt;</span>
          {" "}{personal.name.split(" ")[0]}{" "}
          <span className="gradient-text">/&gt;</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <nav className="flex items-center gap-1 text-sm">
            {[
              { label: "Início", id: "hero" },
              { label: "Projetos", id: "projects" },
              { label: "Contato", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-4 py-2 rounded-lg text-muted hover:text-primary hover:bg-accent-soft transition-all duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="w-px h-6 bg-border mx-3" />
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg text-muted hover:text-primary hover:bg-accent-soft transition-all"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-bg/95 backdrop-blur-md border-t border-border px-5 py-3 flex flex-col gap-1">
          {[
            { label: "Início", id: "hero" },
            { label: "Projetos", id: "projects" },
            { label: "Contato", id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-left py-3 px-4 rounded-lg text-sm text-muted hover:text-primary hover:bg-accent-soft transition-all"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
