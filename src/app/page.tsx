'use client'

import { Compass, UserCheck, Shield, Zap, Lightbulb } from 'lucide-react'
import Link from 'next/link'
import { TypingAnimation } from "@/components/TypingAnimation"
import { Section } from "@/components/Section"
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Footer } from '@/components/Footer'

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      setIsAuthenticated(!!session)
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Compass className="h-6 w-6" />
              <span className="font-bold text-xl">Compass AI</span>
            </Link>

            {!isLoading && (
              <div className="flex items-center gap-4">
                {isAuthenticated ? (
                  <Button asChild variant="outline">
                    <Link href="/home">
                      Ir al Dashboard
                    </Link>
                  </Button>
                ) : (
                  <Button asChild variant="outline">
                    <Link href="/login">
                      Iniciar Sesión
                    </Link>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <Section>
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <TypingAnimation
                words={[
                  { text: "Test Vocacional Gratuito", className: "text-violet-600" },
                  { text: "Descubre tu Carrera", className: "text-rose-600" },
                  { text: "Orientación Profesional", className: "text-amber-600" }
                ]}
                className="text-primary"
              />
              <span className="block mt-2">con Inteligencia Artificial</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Test vocacional profesional que utiliza IA para ayudarte a encontrar tu carrera ideal
            </p>
            <div className="relative justify-center flex items-center gap-4">
              <Link href="/home">
                <ShimmerButton className="px-8 w-full">
                  Probar GRATIS
                </ShimmerButton>
              </Link>
            </div>
          </div>
        </Section>

        {/* Why Choose Compass AI Section */}
        <Section>
          <div className="space-y-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold tracking-tight mb-4">¿Por qué elegir Compass AI?</h2>
              <p className="text-xl text-muted-foreground">
                Descubre cómo nuestra tecnología innovadora transforma la orientación vocacional
              </p>
            </div>
            <BentoGrid className="max-w-5xl mx-auto grid-cols-1 md:grid-cols-3">
              <BentoCard
                name="Personalización Profunda"
                className="col-span-1"
                background={
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-100 to-violet-200" />
                }
                Icon={UserCheck}
                description="Conectamos tus valores y metas con carreras que resuenan con tu proyecto de vida."
                href="/cuestionario"
                cta="Comenzar ahora"
              />
              <BentoCard
                name="Tecnología Confiable"
                className="col-span-1"
                background={
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200" />
                }
                Icon={Shield}
                description="IA de vanguardia combinada con empatía para una experiencia única y valiosa."
                href="/cuestionario"
                cta="Explorar más"
              />
              <BentoCard
                name="Acceso Democrático"
                className="col-span-1"
                background={
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-200" />
                }
                Icon={Zap}
                description="Herramientas profesionales de orientación vocacional accesibles para todos."
                href="/cuestionario"
                cta="Descubrir más"
              />
            </BentoGrid>
          </div>
        </Section>

        {/* About Us Section */}
        <Section>
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight">Sobre Nosotros</h2>
                <p className="text-2xl font-semibold text-primary">
                  Inspirando elecciones, transformando futuros
                </p>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                En Compass AI creemos que elegir una carrera es más que tomar una decisión académica: 
                es encontrar el camino que alinea tus pasiones, habilidades y proyecto de vida.
              </p>
            </div>
            <BentoGrid className="grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto">
              <BentoCard
                name="Nuestra misión"
                className="col-span-1"
                background={
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-rose-200" />
                }
                Icon={Compass}
                description="Facilitar a las personas el descubrimiento de carreras alineadas con su proyecto de vida."
                href="/nosotros"
                cta="Conoce más"
              />
              <BentoCard
                name="Nuestra visión"
                className="col-span-1"
                background={
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200" />
                }
                Icon={Lightbulb}
                description="Ser la herramienta que conecta a cada persona con su mejor futuro."
                href="/nosotros"
                cta="Descubre cómo"
              />
            </BentoGrid>
          </div>
        </Section>

        {/* Team Section */}
        {/* <Section>
          <div className="max-w-3xl mx-auto text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">
                El equipo de Compass AI
              </h2>
              <p className="text-xl text-muted-foreground">
                Nuestro equipo está formado por personas apasionadas por la tecnología y comprometidas 
                con la misión de transformar la forma en que las personas eligen su carrera.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg bg-white/50 backdrop-blur-sm border-2 p-4 flex items-center justify-center"
                >
                  <div className="w-full h-full rounded-full bg-primary/5" />
                </div>
              ))}
            </div>
          </div>
        </Section> */}
      </main>
      <Footer />
      {/* <footer className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Compass AI</h3>
              <p className="text-sm text-muted-foreground">
                Test vocacional profesional con inteligencia artificial para ayudarte a encontrar tu vocación.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Enlaces Útiles</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about">Sobre Nosotros</Link></li>
                <li><Link href="/privacy">Privacidad</Link></li>
                <li><Link href="/terms">Términos</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contacto</h3>
              <p className="text-sm text-muted-foreground">
                contacto@compasscarreras.com
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Compass AI. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer> */}
    </div>
  )
}

