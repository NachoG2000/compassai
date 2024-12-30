import { MercadoPagoConfig, Preference } from 'mercadopago';

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN!
});

export const createPreference = async (amount: number, resultId: number) => {
  try {
    const preference = new Preference(client);
    const result = await preference.create({
      body: {
        items: [
          {
            id: "vocational_test",
            title: "Test Vocacional",
            unit_price: amount,
            quantity: 1,
          },
        ],
        back_urls: {
          success: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/success`,
          failure: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/failure`,
          pending: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/pending`,
        },
        notification_url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/mercadopago/webhook`,
        external_reference: resultId.toString(),
        auto_return: "approved",
        metadata: {
          result_id: resultId
        },
      }
    });

    return {
      initPoint: result.init_point!,
      preferenceId: result.id
    };
  } catch (error) {
    console.error('Error creating preference:', error);
    throw error;
  }
};