'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

function PaymentSuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [initialized, setInitialized] = useState(false)
  const [isValidPayment, setIsValidPayment] = useState(false)
  const [paymentId, setPaymentId] = useState<string>('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Log all incoming parameters immediately
    // console.log('[SuccessPage] URL:', window.location.href)
    
    // Get params using the hook
    const status = searchParams.get('status')
    const collectionStatus = searchParams.get('collection_status')
    const pId = searchParams.get('payment_id') || searchParams.get('collection_id')
    const preferenceId = searchParams.get('preference_id')

    // console.log('[SuccessPage] Search params:', {
    //   status,
    //   collectionStatus,
    //   payment_id: searchParams.get('payment_id'),
    //   collection_id: searchParams.get('collection_id'),
    //   preference_id: preferenceId
    // })

    // Validate all required parameters
    if (!pId) {
      console.error('[SuccessPage] Missing payment_id/collection_id')
      setError('Missing payment identifier')
      return
    }

    if (!preferenceId) {
      console.error('[SuccessPage] Missing preference_id')
      setError('Missing preference identifier')
      return
    }

    const isApproved = status === 'approved' || collectionStatus === 'approved'
    // console.log('[SuccessPage] Payment state:', {
    //   status,
    //   collectionStatus,
    //   paymentId: pId,
    //   preferenceId,
    //   isApproved
    // })
    
    setIsValidPayment(isApproved)
    setPaymentId(pId)
    setInitialized(true)

    // Only attempt update if we have all required data
    if (isApproved && pId && preferenceId) {
      // console.log('[SuccessPage] Attempting to update payment')
      fetch('/api/update-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          payment_id: pId,
          status: 'approved',
          preference_id: preferenceId
        })
      })
      .then(async (res) => {
        const data = await res.json()
        // console.log('[SuccessPage] Update payment response:', {
        //   status: res.status,
        //   ok: res.ok,
        //   data
        // })
        
        if (!res.ok) {
          console.error('[SuccessPage] Failed to update payment:', data)
          setError(`Failed to update payment: ${data.error || 'Unknown error'}`)
        }
      })
      .catch(error => {
        console.error('[SuccessPage] Error updating payment:', error)
        setError(`Network error: ${error.message}`)
      })
    }
  }, [searchParams])

  useEffect(() => {
    if (initialized) {
      // console.log('[SuccessPage] Navigation state:', {
      //   initialized,
      //   isValidPayment,
      //   error
      // })
      
      // Only redirect to error if we're sure it's invalid
      if (!isValidPayment && error) {
        // console.log('[SuccessPage] Redirecting to error due to:', error)
        // router.push('/error')
        return
      }

      // Set a longer timeout for production to ensure the update completes
      const timer = setTimeout(() => {
        // console.log('[SuccessPage] Redirecting to home')
        router.push('/home')
      }, process.env.NODE_ENV === 'production' ? 8000 : 5000)

      return () => clearTimeout(timer)
    }
  }, [initialized, isValidPayment, error, router])

  // Show loading state instead of null
  if (!initialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Verificando pago...</p>
      </div>
    )
  }

  // Show error state if something went wrong
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-xl font-bold text-red-500 mb-4">Error de Procesamiento</h1>
        <p className="text-gray-600 mb-4">{error}</p>
        <Button onClick={() => router.push('/home')}>
          Volver al Inicio
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md p-6 space-y-4">
        <div className="flex flex-col items-center text-center space-y-2">
          <CheckCircle className="w-12 h-12 text-green-500" />
          <h1 className="text-2xl font-bold">¡Pago Exitoso!</h1>
          <p className="text-gray-600">
            Tu pago ha sido procesado correctamente.
          </p>
          <p className="text-sm text-gray-500">
            Operación #{paymentId}
          </p>
        </div>
        
        <div className="pt-4">
          <p className="text-sm text-gray-500 text-center">
            Serás redirigido automáticamente en unos segundos...
          </p>
        </div>

        <Button 
          className="w-full" 
          onClick={() => router.push('/home')}
        >
          Volver al Inicio
        </Button>
      </Card>
    </div>
  )
}

// Main component wrapped in Suspense
export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-gray-500">Cargando...</p>
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  )
} 