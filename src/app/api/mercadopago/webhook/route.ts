import { MercadoPagoConfig, Payment } from 'mercadopago';
import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN!
});

export async function POST(request: Request) {
  try {
    // Verificar la autenticidad de la solicitud
    const signature = request.headers.get('x-signature')
    if (!signature) {
      console.error('Missing signature header')
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // // Verificar que la firma coincida (implementar lógica de verificación)
    // const isValidSignature = verifyWebhookSignature(signature, await request.text())
    // if (!isValidSignature) {
    //   console.error('Invalid signature')
    //   return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    // }

    const body: { data: { id: string } } = await request.json();
    const supabase = await createClient();

    // Verificar si el pago ya fue procesado
    const { data: existingPayment } = await supabase
      .from('payments')
      .select('id')
      .eq('payment_id', body.data.id)
      .single()

    if (existingPayment) {
      console.log('Payment already processed:', body.data.id)
      return NextResponse.json({ message: 'Payment already processed' })
    }

    // Obtener el pago desde MercadoPago
    const payment = await new Payment(client).get({ 
      id: body.data.id 
    });

    // Si el pago está aprobado, actualizar el status del resultado
    if (payment.status === "approved") {
      // Registrar el pago en nuestra base de datos
      const { error: paymentError } = await supabase
        .from('payments')
        .insert({
          payment_id: body.data.id,
          result_id: payment.metadata.result_id,
          status: payment.status,
          amount: payment.transaction_amount
        })

      if (paymentError) {
        console.error('Error registering payment:', paymentError)
        return NextResponse.json(
          { error: 'Failed to register payment' }, 
          { status: 500 }
        )
      }

      // Actualizar el status del resultado
      const { error: resultError } = await supabase
        .from('results')
        .update({ status: 'completed' })
        .eq('id', payment.metadata.result_id)

      if (resultError) {
        console.error('Error updating result:', resultError)
        return NextResponse.json(
          { error: 'Failed to update result' }, 
          { status: 500 }
        )
      }

      // Revalidar la página de inicio
      revalidatePath("/home")
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}

// Función para verificar la firma del webhook
// function verifyWebhookSignature(signature: string, payload: string): boolean {
//   // Implementar la lógica de verificación de firma según la documentación de MercadoPago
//   // https://www.mercadopago.com.ar/developers/es/guides/notifications/webhooks
//   return true // Por ahora retornamos true
// } 