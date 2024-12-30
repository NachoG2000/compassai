import { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Compass } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sobre Nosotros',
  description: 'Conoce más sobre Compass AI y nuestra misión de ayudar a estudiantes a encontrar su vocación profesional',
}

export default function AboutPage() {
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

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8">
            <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary/80 to-primary bg-clip-text text-transparent">
              Sobre Nosotros
            </h1>

            <div className="space-y-12">
              <section>
                <h2 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
                  <span className="bg-primary/10 text-primary p-2 rounded-lg mr-3">
                    🎯
                  </span>
                  Nuestra Misión
                </h2>
                <div className="text-muted-foreground space-y-4 pl-14">
                  <p>
                    En Compass AI, nos dedicamos a empoderar a los estudiantes en su proceso de elección profesional, 
                    combinando la inteligencia artificial con un profundo entendimiento de las aspiraciones personales.
                  </p>
                  <p>
                    Buscamos democratizar el acceso a la orientación vocacional de calidad, proporcionando herramientas 
                    innovadoras que ayuden a cada estudiante a descubrir su verdadero potencial y vocación.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
                  <span className="bg-primary/10 text-primary p-2 rounded-lg mr-3">
                    🔭
                  </span>
                  Nuestra Visión
                </h2>
                <div className="text-muted-foreground space-y-4 pl-14">
                  <p>
                    Aspiramos a ser el referente global en orientación vocacional asistida por inteligencia artificial, 
                    transformando la manera en que los jóvenes toman decisiones sobre su futuro profesional.
                  </p>
                  <p>
                    Visualizamos un mundo donde cada estudiante tenga acceso a herramientas personalizadas que le 
                    permitan tomar decisiones informadas sobre su carrera, reduciendo la incertidumbre y maximizando 
                    sus posibilidades de éxito y satisfacción profesional.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-6 text-foreground flex items-center">
                  <span className="bg-primary/10 text-primary p-2 rounded-lg mr-3">
                    💫
                  </span>
                  Nuestros Valores
                </h2>
                <div className="text-muted-foreground space-y-6 pl-14">
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Innovación</h3>
                    <p>
                      Utilizamos tecnología de vanguardia para proporcionar recomendaciones precisas y personalizadas.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Accesibilidad</h3>
                    <p>
                      Creemos que la orientación vocacional de calidad debe estar al alcance de todos.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Empatía</h3>
                    <p>
                      Entendemos que cada estudiante es único y merece una orientación personalizada.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Compromiso</h3>
                    <p>
                      Nos dedicamos a mejorar constantemente nuestras herramientas para ofrecer el mejor servicio posible.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-primary/5 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Nuestro Compromiso</h2>
                <p className="text-muted-foreground">
                  En Compass AI, estamos comprometidos con la excelencia y la mejora continua. 
                  Trabajamos incansablemente para proporcionar una plataforma que no solo ayude a los estudiantes 
                  a elegir una carrera, sino que también los inspire a perseguir sus sueños con confianza y determinación.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
} 