import { createClient } from "@/utils/supabase/server"
import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

export async function POST(request: Request) {
  console.log('[update-payment] Starting payment update process')
  
  try {
    const body = await request.json()
    console.log('[update-payment] Request body:', body)
    
    const { payment_id, status, preference_id } = body
    const supabase = await createClient()

    // Log the search parameters
    console.log('[update-payment] Searching for result with preference_id:', preference_id)

    // Buscar el resultado usando preference_id
    const { data: result, error: prefError } = await supabase
      .from('results')
      .select('id')
      .eq('preference_id', preference_id)
      .single()

    console.log('[update-payment] Result search response:', {
      result,
      error: prefError?.message
    })

    if (prefError) {
      console.error('[update-payment] Error fetching result:', prefError)
      return NextResponse.json(
        { error: 'Result not found', details: prefError.message },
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