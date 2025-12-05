import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const shop = process.env.SHOP || 'default';

  const rates = [
    {
      serviceCode: 'INTERRAPIDISIMO_STANDARD',
      serviceName: 'Interrapidísimo - Entrega en Dirección (1-2 días)',
      shop,
      country: 'CO',
      baseRate: 8.99,
      weightFactor: 0.5,
      percentFactor: 0.02,
      minDeliveryDays: 1,
      maxDeliveryDays: 2,
      active: true,
    },
    {
      serviceCode: 'INTERRAPIDISIMO_EXPRESS',
      serviceName: 'Interrapidísimo - Express (Mismo día)',
      shop,
      country: 'CO',
      baseRate: 17.98,
      weightFactor: 0.5,
      percentFactor: 0.03,
      minDeliveryDays: 0,
      maxDeliveryDays: 0,
      active: true,
    },
    {
      serviceCode: 'STANDARD',
      serviceName: 'Envío Estándar (5-7 días)',
      shop,
      country: 'default',
      baseRate: 6.29,
      weightFactor: 0.5,
      percentFactor: 0.02,
      minDeliveryDays: 5,
      maxDeliveryDays: 7,
      active: true,
    },
    {
      serviceCode: 'EXPRESS',
      serviceName: 'Envío Express (2-3 días)',
      shop,
      country: 'default',
      baseRate: 15.98,
      weightFactor: 0.5,
      percentFactor: 0.02,
      minDeliveryDays: 2,
      maxDeliveryDays: 3,
      active: true,
    },
  ];

  for (const r of rates) {
    const upserted = await prisma.shippingRate.upsert({
      where: { serviceCode: r.serviceCode },
      update: {
        serviceName: r.serviceName,
        shop: r.shop,
        country: r.country,
        baseRate: r.baseRate,
        weightFactor: r.weightFactor,
        percentFactor: r.percentFactor,
        minDeliveryDays: r.minDeliveryDays,
        maxDeliveryDays: r.maxDeliveryDays,
        active: r.active,
      },
      create: r,
    });

    console.log('Upserted rate:', upserted.serviceCode);
  }

  const all = await prisma.shippingRate.findMany();
  console.log('\nAll shipping rates in DB:');
  all.forEach((a) => console.log(a.serviceCode, a.serviceName, a.shop, a.country, a.baseRate));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
