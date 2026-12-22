import type { GoodsType } from "@/lib/quote-request";

/**
 * The five confirmed services (docs/content.md, D-002), in the order of the
 * company card. `key` maps to `services.items.*` messages; `icon` names the
 * Phosphor icon used by the services section. `goodsType` is the goods type
 * the quote form preselects when the service's card is followed; a service
 * that fits several types (pickup and delivery) names none.
 */
export const services = [
  { key: "furniture", icon: "Couch", goodsType: "furniture" },
  { key: "goods", icon: "Package", goodsType: "boxes" },
  { key: "pickupDelivery", icon: "Truck", goodsType: undefined },
  { key: "moving", icon: "House", goodsType: "moving" },
  { key: "business", icon: "Briefcase", goodsType: "business" },
] as const satisfies ReadonlyArray<{ key: string; icon: string; goodsType: GoodsType | undefined }>;

export type ServiceKey = (typeof services)[number]["key"];
export type ServiceIcon = (typeof services)[number]["icon"];
