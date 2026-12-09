/**
 * The five confirmed services (docs/content.md, D-002), in the order of the
 * company card. `key` maps to `services.items.*` messages; `icon` names the
 * Phosphor icon used by the services section.
 */
export const services = [
  { key: "furniture", icon: "Couch" },
  { key: "goods", icon: "Package" },
  { key: "pickupDelivery", icon: "Truck" },
  { key: "moving", icon: "House" },
  { key: "business", icon: "Briefcase" },
] as const;

export type ServiceKey = (typeof services)[number]["key"];
export type ServiceIcon = (typeof services)[number]["icon"];
