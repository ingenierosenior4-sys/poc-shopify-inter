-- Ensure unique indexes exist (do not attempt to drop indexes tied to constraints)
CREATE UNIQUE INDEX IF NOT EXISTS "ShippingRate_shop_country_serviceCode_key" ON "ShippingRate"("shop", "country", "serviceCode");

CREATE UNIQUE INDEX IF NOT EXISTS "ShippingRate_serviceCode_key" ON "ShippingRate"("serviceCode");
