import { createClient } from "@/utils/supabase/server"
import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

export async function POST(request: Request) {
  console.log('[update-payment] Starting payment update process')
  
  try {
    const body = await request.json()
    console.log('[update-payment] Request body:', body)
    
    const { payment_id, status, preference_id } = body

    // Validate required fields
    if (!payment_id || !status || !preference_id) {
      console.error('[update-payment] Missing required fields:', { payment_id, status, preference_id })
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // First check if payment was already processed
    const { data: existingPayment } = await supabase
      .from('payments')
      .select('id, status')
      .eq('payment_id', payment_id)
      .single()

    if (existingPayment) {
      console.log('[update-payment] Payment already processed:', existingPayment)
      return NextResponse.json({ 
        message: 'Payment already processed',
        status: existingPayment.status 
      })
    }

    // Then look for the result
    console.log('[update-payment] Searching result with preference_id:', preference_id)
    const { data: result, error: prefError } = await supabase
      .from('results')
      .select('id, status')
      .eq('preference_id', preference_id)
      .single()

    console.log('[update-payment] Result search response:', {
      result,
      error: prefError?.message
    })

    if (prefError || !result) {
      console.error('[update-payment] Error fetching result:', prefError)
      return NextResponse.json(
        { error: 'Result not found', details: prefError?.message },
        { status: 404 }
      )
    }

    // Log payment update attempt
    console.log('[update-payment] Updating payment for result:', result.id)

    // Crear o actualizar el pago
    const { error: paymentError } = await supabase
      .from('payments')
      .upsert({
        payment_id,
        result_id: result.id,
        status,
        updated_at: new Date().toISOString()
      })

    if (paymentError) {
      console.error('[update-payment] Error updating payment:', paymentError)
      return NextResponse.json(
        { error: 'Failed to update payment', details: paymentError.message },
        { status: 500 }
      )
    }

    // Log result status update attempt
    console.log('[update-payment] Updating result status to completed')

    // Actualizar el resultado
    const { error: resultError } = await supabase
      .from('results')
      .update({ status: 'completed' })
      .eq('id', result.id)

    if (resultError) {
      console.error('[update-payment] Error updating result:', resultError)
      return NextResponse.json(
        { error: 'Failed to update result', details: resultError.message },
        { status: 500 }
      )
    }

    console.log('[update-payment] Successfully completed payment update process')
    revalidatePath("/home")
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[update-payment] Unexpected error:', error)
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
} 