import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">Error en el Pago</h1>
      <p className="text-gray-600 mb-6">
        Hubo un problema procesando tu pago. Por favor, intenta nuevamente.
      </p>
      <Button asChild>
        <Link href="/home">
          Volver al Inicio
        </Link>
      </Button>
    </div>
  )
}
