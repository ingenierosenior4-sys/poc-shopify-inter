import type { LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { ShippingService } from "../services/shipping-service";

export interface ShippingQuoteRequest {
  address: {
    country: string;
    province?: string;
    zip?: string;
    city?: string;
  };
  items: Array<{
    weight?: number;
    quantity: number;
  }>;
  totalPrice: number;
  shop?: string;
}

/**
 * POST /api/shipping-rates
 * Calcula tarifas de envío basadas en dirección y peso
 * Incluye Interrapidísimo como opción principal
 */
export async function action({ request }: LoaderFunctionArgs) {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    const payload = (await request.json()) as ShippingQuoteRequest;

    // Validar datos
    if (!payload.address || !payload.items) {
      return json(
        { error: "Invalid request payload" },
        { status: 400 }
      );
    }

    // Calcular tarifas
    const rates = await ShippingService.calculateShippingRates({
      shop: payload.shop || "default",
      country: payload.address.country,
      items: payload.items,
      totalPrice: payload.totalPrice,
    });

    // Guardar cotización
    if (payload.shop) {
      await ShippingService.createQuote(
        {
          shop: payload.shop,
          country: payload.address.country,
          items: payload.items,
          totalPrice: payload.totalPrice,
        },
        rates
      );
    }

    return json({ rates, success: true });
  } catch (error) {
    console.error("Shipping calculation error:", error);
    return json(
      { error: "Failed to calculate shipping rates" },
      { status: 500 }
    );
  }
}
