"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"

interface PaymentButtonProps {
  amount: number
  resultId?: number
  children?: React.ReactNode
  className?: string
}

export function PaymentButton({ amount, resultId, children, className }: PaymentButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handlePayment = async () => {
    try {
      setIsLoading(true)
      console.log('Payment started for result:', resultId)

      const response = await fetch('/api/create-preference', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount, resultId }),
      })

      const data = await response.json()
      
      if (data.initPoint) {
        window.location.href = data.initPoint
      }
    } catch (error) {
      console.error('Payment error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button 
      onClick={handlePayment}
      disabled={isLoading}
      className={className}
    >
      {isLoading ? 'Processing...' : children || 'Pay Now'}
    </Button>
  )
} 