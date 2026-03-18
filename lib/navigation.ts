import {
  LayoutDashboard,
  Building2,
  Factory,
  Users,
  Truck,
  FileText,
  Route,
  MapPin,
  Wallet,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  roles?: string[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navigation: NavGroup[] = [
  {
    title: "General",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Empresas",
    items: [
      {
        label: "Transportistas",
        href: "/dashboard/companies",
        icon: Building2,
        roles: ["super_admin", "admin"],
      },
      {
        label: "Clientes",
        href: "/dashboard/client-companies",
        icon: Factory,
        roles: ["super_admin", "admin"],
      },
      {
        label: "Ubicaciones",
        href: "/dashboard/client-locations",
        icon: MapPin,
        roles: ["super_admin", "admin", "client_admin"],
      },
    ],
  },
  {
    title: "Operaciones",
    items: [
      {
        label: "Usuarios",
        href: "/dashboard/users",
        icon: Users,
        roles: ["super_admin", "admin", "client_admin"],
      },
      {
        label: "Vehículos",
        href: "/dashboard/vehicles",
        icon: Truck,
        roles: ["super_admin", "admin", "supervisor"],
      },
      {
        label: "Documentos",
        href: "/dashboard/vehicle-documents",
        icon: FileText,
        roles: ["super_admin", "admin", "supervisor"],
      },
      {
        label: "Viajes",
        href: "/dashboard/trips",
        icon: Route,
        roles: ["super_admin", "admin", "supervisor"],
      },
    ],
  },
  {
    title: "Finanzas",
    items: [
      {
        label: "Finanzas",
        href: "/dashboard/finance",
        icon: Wallet,
        roles: ["super_admin", "admin", "supervisor", "finance"],
      },
    ],
  },
  {
    title: "Sistema",
    items: [
      {
        label: "Configuración",
        href: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
];
