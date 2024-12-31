import Link from 'next/link'

export function Footer() {
  return (
    <footer className="w-full bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Columna 1 - Información principal */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Compass AI</h3>
            <p className="text-muted-foreground text-sm">
              Herramientas de autoconocimiento con inteligencia artificial para ayudarte a definir tu futuro.
            </p>
          </div>

          {/* Columna 2 - Enlaces útiles */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Enlaces Útiles</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/nosotros" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Sobre Nosotros
              </Link>
              <Link href="/privacidad" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacidad
              </Link>
              <Link href="/terminos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Términos
              </Link>
            </nav>
          </div>

          {/* Columna 3 - Contacto */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Contacto</h3>
            <a 
              href="mailto:ia.orientacionvocacionalxxi@gmail.com"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              ia.orientacionvocacionalxxi@gmail.com
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-4 text-center text-sm text-muted-foreground">
          <p>Compass AI</p>
          <p className="mt-1">Herramientas de autoconocimiento con inteligencia artificial para ayudarte a definir tu futuro.</p>
          <p className="mt-4">© {new Date().getFullYear()} Compass AI. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
} 