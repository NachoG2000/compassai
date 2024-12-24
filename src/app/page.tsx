import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Compass, UserCheck, Shield, Zap, Menu, Bell, Settings, Lightbulb } from 'lucide-react'
import Link from 'next/link'
import { TypingAnimation } from "@/components/TypingAnimation"
import { Section } from "@/components/Section"
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
import { ShimmerButton } from "@/components/ui/shimmer-button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Compass className="h-6 w-6" />
              <span className="font-bold text-xl">Compass AI</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <Section>
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <TypingAnimation
                words={[
                  { text: "Explora tu futuro", className: "text-violet-600" },
                  { text: "Descubre tu vocación", className: "text-rose-600" },
                  { text: "Encuentra tu camino", className: "text-amber-600" }
                ]}
                className="text-primary"
              />
              <span className="block mt-2">con nuestra IA avanzada</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Transforma tus intereses en oportunidades concretas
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
                description="Conectamos tus valores y metas con carreras que resuenan con tu propósito de vida."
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
                es encontrar el camino que alinea tus pasiones, habilidades y propósito de vida.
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
                description="Facilitar a las personas el descubrimiento de carreras alineadas con su propósito de vida."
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

      <footer className="py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Compass AI. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

