import db from "../db.server";

export interface ShippingRateType {
  serviceName: string;
  serviceCode: string;
  totalPrice: string;
  currency: string;
  minDeliveryDate?: string;
  maxDeliveryDate?: string;
  description?: string;
}

export interface ShippingQuoteInput {
  shop: string;
  country: string;
  items: Array<{ weight?: number; quantity: number }>;
  totalPrice: number;
}

export const ShippingService = {
  /**
   * Obtener tarifas configuradas por país
   */
  async getRatesByCountry(shop: string, country: string) {
    return db.shippingRate.findMany({
      where: {
        shop,
        country,
        active: true,
      },
      orderBy: { baseRate: "asc" },
    });
  },

  /**
   * Guardar una cotización
   */
  async createQuote(input: ShippingQuoteInput, rates: ShippingRateType[]) {
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    return db.shippingQuote.create({
      data: {
        shop: input.shop,
        country: input.country,
        totalWeight: input.items.reduce(
          (sum, item) => sum + (item.weight || 0) * item.quantity,
          0
        ),
        totalPrice: input.totalPrice.toString(),
        rates: JSON.stringify(rates),
        expiresAt,
      },
    });
  },

  /**
   * Obtener configuración de envío personalizada
   */
  async getShippingConfig(shop: string) {
    const rates = await db.shippingRate.findMany({
      where: { shop, active: true },
    });

    return {
      enableCustomRates: rates.length > 0,
      baseShippingCost: rates[0]?.baseRate || 5.99,
      apiEndpoint: process.env.SHIPPING_API_ENDPOINT,
    };
  },

  /**
   * Calcular tarifas de envío incluyendo Interrapidísimo
   */
  async calculateShippingRates(request: ShippingQuoteInput): Promise<ShippingRateType[]> {
    const { country, items, totalPrice } = request;

    // Calcular peso total
    const totalWeight = items.reduce((sum, item) => {
      return sum + (item.weight || 0) * item.quantity;
    }, 0);

    // Tarifas base por país
    const baseRates: Record<string, number> = {
      CO: 8.99, // Colombia - Interrapidísimo es fuerte aquí
      US: 5.99,
      CA: 7.99,
      MX: 12.99,
      default: 15.99,
    };

    const countryRate = baseRates[country] || baseRates.default;
    const weightRate = totalWeight > 0 ? totalWeight * 0.5 : 0;
    const percentRate = totalPrice * 0.02;

    // Opciones de envío disponibles
    const rates: ShippingRateType[] = [
      {
        serviceName: "Interrapidísimo - Entrega en Dirección (1-2 días)",
        serviceCode: "INTERRAPIDISIMO_STANDARD",
        totalPrice: (countryRate + weightRate).toFixed(2),
        currency: "USD",
        minDeliveryDate: new Date(Date.now() + 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        maxDeliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        description: "Entrega puerta a puerta con Interrapidísimo",
      },
      {
        serviceName: "Interrapidísimo - Express (Mismo día)",
        serviceCode: "INTERRAPIDISIMO_EXPRESS",
        totalPrice: (countryRate * 2 + weightRate + percentRate).toFixed(2),
        currency: "USD",
        minDeliveryDate: new Date(Date.now()).toISOString().split("T")[0],
        maxDeliveryDate: new Date(Date.now()).toISOString().split("T")[0],
        description: "Entrega express el mismo día en zonas disponibles",
      },
      {
        serviceName: "Envío Estándar (5-7 días)",
        serviceCode: "STANDARD",
        totalPrice: (countryRate * 0.7 + weightRate).toFixed(2),
        currency: "USD",
        minDeliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        maxDeliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        description: "Envío económico estándar",
      },
      {
        serviceName: "Envío Express (2-3 días)",
        serviceCode: "EXPRESS",
        totalPrice: (countryRate * 1.5 + weightRate + percentRate).toFixed(2),
        currency: "USD",
        minDeliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        maxDeliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        description: "Envío rápido con seguimiento",
      },
    ];

    return rates;
  },
};
