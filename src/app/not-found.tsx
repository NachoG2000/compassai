import { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Compass, Home } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Página no encontrada',
  description: 'La página que buscas no existe - Compass AI',
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2 hover:opacity-75 transition-opacity">
              <Compass className="h-6 w-6" />
              <span className="font-bold text-xl">Compass AI</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center min-h-[90vh]">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto text-center">
            <h1 className="text-8xl font-bold mb-4 bg-gradient-to-r from-primary/80 to-primary bg-clip-text text-transparent">
              404
            </h1>
            
            <h2 className="text-2xl font-semibold mb-4 text-foreground">
              Página no encontrada
            </h2>
            
            <p className="text-muted-foreground mb-8">
              Lo sentimos, la página que estás buscando no existe o ha sido movida.
            </p>

            <Link href="/">
              <Button className="gap-2">
                <Home className="h-4 w-4" />
                Volver al inicio
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
} 