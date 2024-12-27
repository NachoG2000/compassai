'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

interface SuccessPageProps {
  searchParams: {
    status?: string
    collection_status?: string
    payment_id?: string
    collection_id?: string
    preference_id?: string
  }
}

export default function SuccessPage({
  searchParams,
}: SuccessPageProps) {
  const router = useRouter()
  const [initialized, setInitialized] = useState(false)
  const [isValidPayment, setIsValidPayment] = useState(false)
  const [paymentId, setPaymentId] = useState<string>('')

  useEffect(() => {
    // Add detailed logging
    console.log('[SuccessPage] Initializing with searchParams:', {
      status: searchParams.status,
      collection_status: searchParams.collection_status,
      payment_id: searchParams.payment_id,
      collection_id: searchParams.collection_id,
      preference_id: searchParams.preference_id
    })

    const status = searchParams.status
    const collectionStatus = searchParams.collection_status
    const pId = searchParams.payment_id || searchParams.collection_id

    const isApproved = status === 'approved' || collectionStatus === 'approved'
    
    console.log('[SuccessPage] Payment validation:', {
      status,
      collectionStatus,
      paymentId: pId,
      isApproved
    })
    
    setIsValidPayment(isApproved)
    setPaymentId(pId || '')
    setInitialized(true)

    if (isApproved && pId) {
      console.log('[SuccessPage] Attempting to update payment')
      fetch('/api/update-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          payment_id: pId,
          status: 'approved',
          preference_id: searchParams.preference_id
        })
      })
      .then(async (res) => {
        const data = await res.json()
        console.log('[SuccessPage] Update payment response:', {
          status: res.status,
          data
        })
        if (!res.ok) {
          console.error('[SuccessPage] Failed to update payment:', data)
        }
      })
      .catch(error => {
        console.error('[SuccessPage] Error updating payment:', error)
      })
    }
  }, [searchParams])

  useEffect(() => {
    if (initialized) {
      console.log('[SuccessPage] Navigation check:', {
        initialized,
        isValidPayment
      })
      
      if (!isValidPayment) {
        console.log('[SuccessPage] Invalid payment - redirecting to error')
        router.push('/error')
        return
      }

      const timer = setTimeout(() => {
        console.log('[SuccessPage] Success timeout complete - redirecting to home')
        router.push('/home')
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [initialized, isValidPayment, router])

  if (!initialized || !isValidPayment) {
    return null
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