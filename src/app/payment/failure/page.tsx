'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { XCircle } from "lucide-react"

function PaymentFailureContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [initialized, setInitialized] = useState(false)
  const [paymentId, setPaymentId] = useState<string>('')
  const [errorMessage, setErrorMessage] = useState<string>('Hubo un problema al procesar tu pago')
  const [isProcessing, setIsProcessing] = useState(true)

  useEffect(() => {
    // Log all incoming parameters immediately
    // console.log('[FailurePage] URL:', window.location.href)
    
    // Get params using the hook
    const status = searchParams.get('status')
    const collectionStatus = searchParams.get('collection_status')
    const pId = searchParams.get('payment_id') || searchParams.get('collection_id')
    const preferenceId = searchParams.get('preference_id')

    // console.log('[FailurePage] Search params:', {
    //   status,
    //   collectionStatus,
    //   payment_id: searchParams.get('payment_id'),
    //   collection_id: searchParams.get('collection_id'),
    //   preference_id: preferenceId
    // })

    // Set payment ID if available
    if (pId) {
      setPaymentId(pId)
    }

    // Get error details if available
    const errorDetail = searchParams.get('error_description')
    if (errorDetail) {
      setErrorMessage(errorDetail)
    }

    setInitialized(true)

    // Register the failed attempt if we have enough information
    if (pId && preferenceId) {
      setIsProcessing(true)
    //   console.log('[FailurePage] Registering failed payment attempt')
      fetch('/api/update-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          payment_id: pId,
          status: 'failed',
          preference_id: preferenceId
        })
      })
      .then(async (res) => {
        const data = await res.json()
        // console.log('[FailurePage] Update payment response:', {
        //   status: res.status,
        //   ok: res.ok,
        //   data
        // })
      })
      .catch(error => {
        // console.error('[FailurePage] Error updating payment:', error)
      })
      .finally(() => {
        setIsProcessing(false)
      })
    } else {
      setIsProcessing(false)
    }
  }, [searchParams])

  useEffect(() => {
    if (initialized) {
      // Redirect to home after a delay
      const timer = setTimeout(() => {
        // console.log('[FailurePage] Redirecting to home')
        router.push('/home')
      }, 10000) // Give users more time to read the error message

      return () => clearTimeout(timer)
    }
  }, [initialized, router])

  // Show loading state
  if (!initialized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-2">
        <p className="text-gray-500">Verificando estado del pago...</p>
        {isProcessing && (
          <p className="text-sm text-muted-foreground text-center max-w-xs">
                Procesando tus respuestas para generar recomendaciones personalizadas...
                ⏳ Tiempo estimado: 30-60 segundos
                Por favor, mantén esta ventana abierta mientras nuestro sistema de IA completa el análisis.
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md p-6 space-y-4">
        <div className="flex flex-col items-center text-center space-y-2">
          <XCircle className="w-12 h-12 text-red-500" />
          <h1 className="text-2xl font-bold text-red-600">Pago No Completado</h1>
          <p className="text-gray-600">
            {errorMessage}
          </p>
          {paymentId && (
            <p className="text-sm text-gray-500">
              Operación #{paymentId}
            </p>
          )}
        </div>
        
        <div className="space-y-4 pt-4">
          {isProcessing ? (
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-500">
                Procesando tu solicitud...
              </p>
              <p className="text-xs text-muted-foreground">
                Este proceso puede tardar entre 30-60 segundos
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500 text-center">
                Serás redirigido automáticamente en unos segundos...
              </p>
              <div className="flex flex-col gap-2">
                <Button 
                  className="w-full" 
                  onClick={() => router.push('/home')}
                  variant="outline"
                  disabled={isProcessing}
                >
                  Volver al Inicio
                </Button>
                <Button 
                  className="w-full" 
                  onClick={() => window.history.back()}
                  disabled={isProcessing}
                >
                  Intentar Nuevamente
                </Button>
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  )
}

// Main component wrapped in Suspense
export default function FailurePage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-gray-500">Cargando...</p>
        </div>
      }
    >
      <PaymentFailureContent />
    </Suspense>
  )
}
