import { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Compass } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Términos y Condiciones',
  description: 'Términos y condiciones de uso de Compass AI - Test vocacional profesional',
}

export default function TermsPage() {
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
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary/80 to-primary bg-clip-text text-transparent">
              Términos y Condiciones
            </h1>
            
            <p className="text-muted-foreground mb-8">
              Al utilizar Compass AI, aceptas los siguientes términos y condiciones, diseñados para garantizar una experiencia segura, clara y transparente:
            </p>

            <div className="space-y-12 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">1. Propósito del Servicio</h2>
                <p>
                  Compass AI es una plataforma que utiliza inteligencia artificial para ofrecer recomendaciones personalizadas sobre opciones de carrera. Estas recomendaciones tienen carácter orientativo y no sustituyen el asesoramiento profesional ni garantizan resultados específicos.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">2. Uso Personal y No Comercial</h2>
                <p>
                  Compass AI está destinado únicamente a uso personal. Cualquier uso comercial, reproducción, distribución o modificación de sus contenidos sin autorización previa está estrictamente prohibido.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">3. Responsabilidad del Usuario</h2>
                <p>
                  Eres responsable de la precisión de la información que proporcionas en la plataforma, ya que esto influye directamente en la calidad de las recomendaciones generadas.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">4. Limitación de Responsabilidad</h2>
                <p>
                  Compass AI no se responsabiliza por decisiones tomadas basadas en las recomendaciones proporcionadas. El uso de la plataforma debe considerarse como una herramienta de apoyo, y la decisión final queda exclusivamente en manos del usuario.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">5. Actualizaciones y Cambios en el Servicio</h2>
                <p>
                  Nos reservamos el derecho de actualizar, modificar o descontinuar el servicio en cualquier momento, con el objetivo de mejorar la experiencia del usuario.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">6. Cumplimiento de Normas</h2>
                <p>
                  El usuario se compromete a no utilizar Compass AI para actividades fraudulentas, malintencionadas o contrarias a las leyes locales aplicables.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">7. Privacidad y Datos</h2>
                <p>
                  El uso de Compass AI está sujeto a nuestra{' '}
                  <Link href="/privacidad" className="text-primary hover:underline font-medium">
                    Política de Privacidad
                  </Link>
                  , donde explicamos cómo recopilamos, protegemos y usamos tus datos personales. Te recomendamos leerla antes de utilizar el servicio.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">8. Consentimiento del Usuario</h2>
                <p>
                  Al acceder y utilizar Compass AI, declaras haber leído, entendido y aceptado estos Términos y Condiciones. Si no estás de acuerdo con algún término, te solicitamos no utilizar la plataforma.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">9. Derechos de Cancelación</h2>
                <p>
                  Como usuario, tienes el derecho de cancelar tu cuenta en cualquier momento. Nos reservamos el derecho de suspender o desactivar cuentas que infrinjan estas condiciones.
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