import { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Compass } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: 'Política de privacidad de Compass AI - Test vocacional profesional',
}

export default function PrivacyPage() {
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
              Política de Privacidad
            </h1>
            
            <div className="text-muted-foreground mb-8 text-sm">
              Última actualización: 21/12/2024
            </div>

            <div className="space-y-12 text-muted-foreground">
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">1. Información que recolectamos</h2>
                <p className="mb-4">Recolectamos los siguientes datos personales:</p>
                <ul className="list-disc pl-6 space-y-2 ml-4">
                  <li>Respuestas a los tests de orientación vocacional.</li>
                  <li>Nombre, dirección de correo electrónico e imagen de perfil (si te registrás con tu cuenta de Google).</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">2. Finalidad del uso de los datos</h2>
                <p className="mb-4">Usamos tus datos para:</p>
                <ul className="list-disc pl-6 space-y-2 ml-4">
                  <li>Generar recomendaciones personalizadas de carreras.</li>
                  <li>Mejorar nuestro servicio y experiencia de usuario.</li>
                  <li>Enviar actualizaciones sobre el servicio (solo si aceptaste recibirlas).</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">3. Cómo protegemos tus datos</h2>
                <ul className="list-disc pl-6 space-y-2 ml-4">
                  <li>Los datos recolectados se almacenan en servidores seguros.</li>
                  <li>Implementamos medidas técnicas y organizativas para proteger tus datos contra accesos no autorizados.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">4. Divulgación de datos</h2>
                <p>No compartimos tus datos personales con terceros sin tu consentimiento explícito, excepto si es requerido por ley.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">5. Derechos del usuario</h2>
                <p className="mb-4">Podés ejercer los siguientes derechos:</p>
                <ul className="list-disc pl-6 space-y-2 ml-4 mb-4">
                  <li>Acceder a tus datos personales almacenados.</li>
                  <li>Solicitar la rectificación de datos incorrectos.</li>
                  <li>Solicitar la eliminación de tus datos.</li>
                </ul>
                <p>
                  Para ejercer estos derechos, escribinos a:{' '}
                  <a 
                    href="mailto:ia.orientacionvocacionalxxi@gmail.com"
                    className="text-primary hover:underline font-medium"
                  >
                    ia.orientacionvocacionalxxi@gmail.com
                  </a>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">6. Contacto</h2>
                <p>
                  Si tenés dudas o inquietudes sobre esta Política de Privacidad, podés contactarnos a:{' '}
                  <a 
                    href="mailto:ia.orientacionvocacionalxxi@gmail.com"
                    className="text-primary hover:underline font-medium"
                  >
                    ia.orientacionvocacionalxxi@gmail.com
                  </a>
                </p>
              </section>

              {/* <section className="bg-muted/50 p-8 rounded-lg mt-12 border">
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Texto de Consentimiento</h2>
                <p className="mb-4">Antes de iniciar el test:</p>
                <blockquote className="border-l-4 border-primary pl-4 mb-6 italic bg-white p-4 rounded">
                  "Al continuar, aceptás nuestra Política de Privacidad y consentís el uso de tus datos personales para generar recomendaciones de carrera y mejorar nuestro servicio."
                </blockquote>
                <div className="flex items-center space-x-3 bg-white p-4 rounded">
                  <div className="w-5 h-5 border-2 border-primary rounded flex items-center justify-center bg-primary/10">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-4 w-4 text-primary" 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path 
                        fillRule="evenodd" 
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                        clipRule="evenodd" 
                      />
                    </svg>
                  </div>
                  <span className="text-foreground">Acepto los términos y condiciones y la Política de Privacidad.</span>
                </div>
              </section> */}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
} 