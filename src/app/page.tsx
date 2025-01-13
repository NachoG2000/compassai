'use client'

import { Compass, UserCheck, Shield, Zap, Lightbulb, ArrowRight, Check, X, Search, Target, CheckCircle, AlertTriangle } from 'lucide-react'
import Link from 'next/link'
import { TypingAnimation } from "@/components/TypingAnimation"
import { Section } from "@/components/Section"
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Footer } from '@/components/Footer'
import { PricingCards } from "@/components/blocks/pricing-cards"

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

  const pricingTiers = [
    {
      name: "Prueba Gratuita",
      price: 0,
      description: "Descubre las bases de tu perfil vocacional",
      features: [
        { name: "Test vocacional básico", included: true },
        { name: "Resultados preliminares", included: true },
        { name: "Categorías principales", included: true },
      ],
      cta: {
        text: "Comenzar Gratis",
        href: "/home"
      }
    },
    {
      name: "Resultados Completos",
      originalPrice: 11999,
      price: 2999,
      discount: "75% off",
      description: "Oferta por tiempo limitado",
      highlight: true,
      features: [
        { name: "Análisis detallado de todas las categorías profesionales", included: true },
        { name: "Información completa de cada carrera recomendada", included: true },
        { name: "Perspectivas laborales específicas para cada área", included: true },
        { name: "Perfiles de graduado detallados por categoría", included: true },
        { name: "Listado completo de carreras y universidades", included: true },
        { name: "Detalles sobre modalidades, duración y requisitos", included: true },
      ],
      cta: {
        text: "Desbloquear Resultados Completos",
        href: "/home"
      }
    }
  ];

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
                  { text: "Descubre tu carrera", className: "text-violet-600" },
                  { text: "Explora tu futuro", className: "text-rose-600" },
                  { text: "Proyecta tu camino", className: "text-amber-600" }
                ]}
                className="text-primary"
              />
              <span className="block mt-2">con Inteligencia Artificial</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Te ayudamos a elegir la carrera que mejor se adapta a vos. Transforma tus intereses en opciones concretas.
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
                Descubre cómo nuestra tecnología innovadora revoluciona la planificación de tu futuro académico y profesional.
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
                name="Flexibilidad"
                className="col-span-1"
                background={
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-200" />
                }
                Icon={Zap}
                description="Elige la versión gratuita o premium, según lo que mejor se ajuste a tus necesidades."
                href="/cuestionario"
                cta="Descubrir más"
              />
            </BentoGrid>
          </div>
        </Section>

        {/* How it Works Section */}
        <Section>
          <div className="space-y-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold tracking-tight mb-4">¿Qué es Compass AI y cómo funciona?</h2>
              <p className="text-xl text-muted-foreground">
                Tu aliado para tomar decisiones vocacionales informadas y personalizadas.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold mb-6">Cómo funciona:</h3>
              <BentoGrid className="grid-cols-1 md:grid-cols-3">
                <BentoCard
                  name="Exploración personalizada"
                  className="col-span-1"
                  background={
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-indigo-200" />
                  }
                  Icon={Search}
                  description="Usamos IA avanzada para analizar tus intereses, habilidades y personalidad."
                  href="/cuestionario"
                  cta="Comenzar"
                />
                <BentoCard
                  name="Recomendaciones precisas"
                  className="col-span-1"
                  background={
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-rose-200" />
                  }
                  Icon={Target}
                  description="Conectamos tus resultados con una base de datos de más de 500 carreras a distancia en Argentina."
                  href="/cuestionario"
                  cta="Explorar"
                />
                <BentoCard
                  name="Decisiones informadas"
                  className="col-span-1"
                  background={
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200" />
                  }
                  Icon={CheckCircle}
                  description="Te ayudamos a evaluar opciones de estudio según tu estilo de vida y metas."
                  href="/cuestionario"
                  cta="Descubrir"
                />
              </BentoGrid>

              <div className="mt-12 flex justify-center">
                {/* Desktop version */}
                <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground bg-muted/50 px-6 py-3 rounded-lg">
                  <span>Perfil</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Test vocacional</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Análisis IA</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Recomendaciones</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>Evaluación</span>
                </div>

                {/* Mobile version */}
                <div className="md:hidden flex flex-col items-center gap-2 text-sm text-muted-foreground">
                  <div className="bg-muted/50 px-4 py-2 rounded-lg w-48 text-center">
                    Perfil
                  </div>
                  <div className="h-6 flex items-center justify-center">
                    <ArrowRight className="h-4 w-4 rotate-90" />
                  </div>
                  <div className="bg-muted/50 px-4 py-2 rounded-lg w-48 text-center">
                    Test vocacional
                  </div>
                  <div className="h-6 flex items-center justify-center">
                    <ArrowRight className="h-4 w-4 rotate-90" />
                  </div>
                  <div className="bg-muted/50 px-4 py-2 rounded-lg w-48 text-center">
                    Análisis IA
                  </div>
                  <div className="h-6 flex items-center justify-center">
                    <ArrowRight className="h-4 w-4 rotate-90" />
                  </div>
                  <div className="bg-muted/50 px-4 py-2 rounded-lg w-48 text-center">
                    Recomendaciones
                  </div>
                  <div className="h-6 flex items-center justify-center">
                    <ArrowRight className="h-4 w-4 rotate-90" />
                  </div>
                  <div className="bg-muted/50 px-4 py-2 rounded-lg w-48 text-center">
                    Evaluación
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <Link href="/home">
                  <ShimmerButton className="px-8">
                    Probar GRATIS y descubrir mi carrera
                  </ShimmerButton>
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* What We Do Section */}
        {/* <Section>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16">
              ¿Qué hacemos y qué no hacemos?
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Lo que hacemos */}
              {/* <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-white p-8 transition-all duration-300 hover:shadow-lg border border-emerald-100">
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-100 transition-all duration-500 group-hover:scale-150" />
                
                <div className="relative">
                  <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                    <Check className="h-8 w-8" />
                  </div>
                  
                  <h3 className="mb-6 text-2xl font-semibold text-emerald-900">Lo que hacemos</h3>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-2">
                      <div className="mt-1 rounded-full bg-emerald-100 p-1">
                        <Check className="h-4 w-4 text-emerald-600" />
                      </div>
                      <span className="text-emerald-900">Ayudamos a descubrir carreras alineadas con vos usando tests y análisis basados en datos.</span>
                    </li>
                    <li className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-2">
                      <div className="mt-1 rounded-full bg-emerald-100 p-1">
                        <Check className="h-4 w-4 text-emerald-600" />
                      </div>
                      <span className="text-emerald-900">Facilitamos decisiones académicas con recomendaciones claras y prácticas.</span>
                    </li>
                  </ul>
                </div>
              </div> */}

              {/* Lo que no hacemos */}
              {/* <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-50 to-white p-8 transition-all duration-300 hover:shadow-lg border border-rose-100">
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-rose-100 transition-all duration-500 group-hover:scale-150" />
                
                <div className="relative">
                  <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500 text-white">
                    <X className="h-8 w-8" />
                  </div>
                  
                  <h3 className="mb-6 text-2xl font-semibold text-rose-900">Lo que no hacemos</h3>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-2">
                      <div className="mt-1 rounded-full bg-rose-100 p-1">
                        <X className="h-4 w-4 text-rose-600" />
                      </div>
                      <span className="text-rose-900">No hacemos diagnósticos psicológicos.</span>
                    </li>
                    <li className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-2">
                      <div className="mt-1 rounded-full bg-rose-100 p-1">
                        <X className="h-4 w-4 text-rose-600" />
                      </div>
                      <span className="text-rose-900">No reemplazamos el asesoramiento profesional.</span>
                    </li>
                  </ul>
                </div>
              </div> */}
            {/* </div> */}

            {/* Important Note */}
            {/* <div className="mt-12 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-white p-8 transition-all duration-300 hover:shadow-lg border border-blue-100">
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-100 transition-all duration-500 group-hover:scale-150" />
              
              <div className="relative flex gap-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                </div>
                
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-blue-900">Importante</h3>
                  <p className="text-blue-800 leading-relaxed">
                    Este servicio está diseñado para ayudarte en tu autoconocimiento y en la exploración de opciones académicas. 
                    No garantiza éxito en tus decisiones vocacionales ni sustituye la consulta con un profesional especializado. 
                    Recomendamos complementar esta herramienta con el apoyo de orientadores o psicólogos especializados para un análisis más profundo.
                  </p>
                </div>
              </div>
            </div> */}
          {/* </div>
        </Section> */}

        {/* Future Features Section */}
        {/* <Section>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">Un servicio que evoluciona contigo</h2>
              <p className="text-xl text-muted-foreground">
                Nuestro compromiso es ofrecerte recomendaciones personalizadas y útiles, pero sabemos que el camino 
                para elegir tus próximos pasos puede ser mucho más amplio. Por eso, estamos trabajando en nuevas 
                funcionalidades que estarán disponibles en próximas versiones:
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="font-semibold">Compatibilidad con universidades internacionales y presenciales</h3>
                <p className="text-muted-foreground">Ampliamos nuestra base de datos para incluir opciones académicas de calidad en todo el mundo, tanto en modalidades tradicionales como a distancia.</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Evaluaciones para elegir entre modalidades</h3>
                <p className="text-muted-foreground">Incorporaremos herramientas que te ayuden a decidir qué formato educativo se adapta mejor a tus necesidades y estilo de aprendizaje.</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Proyecciones del mercado laboral</h3>
                <p className="text-muted-foreground">Añadiremos datos sobre tendencias de empleo, sectores en expansión y demandas laborales futuras para ayudarte a tomar decisiones alineadas con la realidad del mercado.</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Opciones personalizadas de desarrollo profesional</h3>
                <p className="text-muted-foreground">Incorporaremos rutas educativas y laborales recomendadas según tus intereses y habilidades, como certificaciones cortas, bootcamps y talleres especializados.</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Seguimiento y análisis continuo</h3>
                <p className="text-muted-foreground">Estamos diseñando un módulo para que evalúes tu progreso y ajustes tus elecciones en función de tus logros y cambios de intereses.</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Simulación de escenarios</h3>
                <p className="text-muted-foreground">Explora cómo distintas decisiones académicas y profesionales pueden impactar tu futuro, con simulaciones respaldadas por datos reales.</p>
              </div>
            </div>
          </div>
        </Section> */}

        {/* Pricing Section */}
        <Section>
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">Planes Disponibles</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Elige el plan que mejor se adapte a tus necesidades y comienza tu viaje de descubrimiento profesional.
              </p>
            </div>
            <PricingCards tiers={pricingTiers} />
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
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-100 to-violet-200" />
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
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-200" />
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
                Herramientas de autoconocimiento con inteligencia artificial para ayudarte a definir tu futuro.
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

