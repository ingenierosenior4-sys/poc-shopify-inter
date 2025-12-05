-- CreateTable
CREATE TABLE "ShippingRate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "baseRate" REAL NOT NULL,
    "weightFactor" REAL NOT NULL DEFAULT 0.5,
    "percentFactor" REAL NOT NULL DEFAULT 0.02,
    "minDeliveryDays" INTEGER NOT NULL DEFAULT 1,
    "maxDeliveryDays" INTEGER NOT NULL DEFAULT 1,
    "serviceName" TEXT NOT NULL,
    "serviceCode" TEXT NOT NULL UNIQUE,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ShippingRate_shop_country_serviceCode_key" UNIQUE ("shop", "country", "serviceCode")
);

-- CreateTable
CREATE TABLE "ShippingQuote" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "cartId" TEXT,
    "country" TEXT NOT NULL,
    "totalWeight" REAL NOT NULL,
    "totalPrice" DECIMAL NOT NULL,
    "selectedRate" TEXT,
    "rates" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME NOT NULL
);
