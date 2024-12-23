import { createClient } from "@/utils/supabase/server"
import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"

export async function POST(request: Request) {
  try {
    const { payment_id, status, preference_id } = await request.json()
    const supabase = await createClient()

    // Buscar el resultado usando preference_id
    const { data: result, error: prefError } = await supabase
      .from('results')
      .select('id')
      .eq('preference_id', preference_id)
      .single()

    if (prefError) {
      console.error('Error fetching result:', prefError)
      return NextResponse.json(
        { error: 'Result not found' },
        { status: 404 }
      )
    }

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
      console.error('Error updating payment:', paymentError)
      return NextResponse.json(
        { error: 'Failed to update payment' },
        { status: 500 }
      )
    }

    // Actualizar el resultado
    const { error: resultError } = await supabase
      .from('results')
      .update({ status: 'completed' })
      .eq('id', result.id)

    if (resultError) {
      console.error('Error updating result:', resultError)
      return NextResponse.json(
        { error: 'Failed to update result' },
        { status: 500 }
      )
    }

    revalidatePath("/home")
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in update-payment:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
} 