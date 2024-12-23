import { createPreference } from '@/lib/mercadopago'
import { createClient } from "@/utils/supabase/server"
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { amount, resultId } = await request.json()
    
    // Crear la preferencia en MercadoPago
    const { initPoint, preferenceId } = await createPreference(amount, resultId)
    
    // Actualizar el resultado con el preference_id
    const supabase = await createClient()
    const { error: updateError } = await supabase
      .from('results')
      .update({ preference_id: preferenceId })
      .eq('id', resultId)

    if (updateError) {
      console.error('Error updating result with preference_id:', updateError)
      return NextResponse.json(
        { error: 'Failed to update result' },
        { status: 500 }
      )
    }
    
    return NextResponse.json({ initPoint })
  } catch (error) {
    console.error('Error in create-preference route:', error)
    return NextResponse.json(
      { error: 'Failed to create payment preference' },
      { status: 500 }
    )
  }
} 