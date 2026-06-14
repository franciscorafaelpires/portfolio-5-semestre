import { personal } from "../data/portfolio"

export function Footer() {
  return (
    <footer className="relative py-8 sm:py-10 px-5 sm:px-8">
      {/* Gradient divider */}
      <div className="section-divider mb-8 sm:mb-10" />

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-muted">
          &copy; {new Date().getFullYear()} {personal.name}. Todos os direitos reservados.
        </p>
        <p className="text-xs text-muted/60">
          Feito com <span className="gradient-text">♥</span> e React + TypeScript
        </p>
      </div>
    </footer>
  )
}
