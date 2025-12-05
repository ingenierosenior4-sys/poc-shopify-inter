import type {
  CartDeliveryOptionsTransformRunInput,
  CartDeliveryOptionsTransformRunResult
} from "../generated/api";

const NO_CHANGES: CartDeliveryOptionsTransformRunResult = {
  operations: [],
};

type Configuration = {};

/**
 * Función de transformación de opciones de envío
 * Integra Interrapidísimo como método principal de entrega
 */
export function cartDeliveryOptionsTransformRun(
  input: CartDeliveryOptionsTransformRunInput
): CartDeliveryOptionsTransformRunResult {

  let economyOptionHandle: string | undefined;
  for (const group of input.cart.deliveryGroups) {
    for (const option of group.deliveryOptions) {
     if (option.title === "Economy") {
      economyOptionHandle = option.handle;
     }
    }
  }

  if (!economyOptionHandle) return NO_CHANGES;

  return {
    operations: [
      {
        deliveryOptionRename: {
          deliveryOptionHandle: economyOptionHandle,
          title: "Interrapidísimo Estándar sd"
        }
      }
    ]
  }
}


