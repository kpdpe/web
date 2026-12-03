import { PLATFORM_ICONS } from "../ui/platform-icons";
export type ClassTab =
  | "classes"
  | "enrollment"
  | "orders"
  | "promocodes"
  | "transportation"
  | "scheduledpickups";
export interface ClassMenuItem {
  readonly id: ClassTab;
  readonly label: string;
  readonly icon: string;
  readonly route: readonly unknown[];
  readonly section: "class" | "sales" | "transportation";
}
export const CLASS_MENU_SECTIONS = [
  { id: "class", label: "Class" },
  { id: "sales", label: "Sales" },
  { id: "transportation", label: "Transportation" },
] as const;
export const CLASS_MENU_ITEMS: readonly ClassMenuItem[] = [
  {
    id: "classes",
    label: "Classes",
    icon: PLATFORM_ICONS.classes,
    route: ["/class"],
    section: "class",
  },
  {
    id: "enrollment",
    label: "Enrollment",
    icon: PLATFORM_ICONS.enrollment,
    route: ["/class/enrollment"],
    section: "class",
  },
  {
    id: "orders",
    label: "Orders",
    icon: PLATFORM_ICONS.orders,
    route: ["/class/orders"],
    section: "sales",
  },
  {
    id: "promocodes",
    label: "Promo Codes",
    icon: PLATFORM_ICONS.promoCodes,
    route: ["/class/promocodes"],
    section: "sales",
  },
  {
    id: "transportation",
    label: "Transportation Service",
    icon: PLATFORM_ICONS.transportationService,
    route: ["/class/transportation-service"],
    section: "transportation",
  },
  {
    id: "scheduledpickups",
    label: "Scheduled Pickups",
    icon: PLATFORM_ICONS.scheduledPickups,
    route: ["/class/scheduled-pickups"],
    section: "transportation",
  },
];
