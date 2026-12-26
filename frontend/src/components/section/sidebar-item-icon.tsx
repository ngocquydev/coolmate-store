"use client";

import {
  ArrowDownToLine,
  ChevronDown,
  CircleHelp,
  Percent,
  RefreshCw,
  ShoppingBag,
  Star,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  type ProfileSidebarItem,
  type ProfileTabId,
} from "@/components/pages/constants/profile";
import { cn } from "@/lib/utils";

const SIDEBAR_ICON_MAP: Record<
  ProfileTabId,
  { Icon: LucideIcon; iconClassName?: string }
> = {
  info: { Icon: ChevronDown, iconClassName: "stroke-[2.5]" },
  referral: { Icon: UserPlus, iconClassName: "stroke-[2.25]" },
  companion: { Icon: Users },
  orders: { Icon: ShoppingBag },
  coolcash: { Icon: RefreshCw },
  vouchers: { Icon: Percent, iconClassName: "stroke-[2.5]" },
  addresses: { Icon: ArrowDownToLine, iconClassName: "stroke-[2.25]" },
  reviews: { Icon: Star },
  policies: { Icon: CircleHelp },
};

export interface SidebarItemIconProps {
  item: ProfileSidebarItem;
  active: boolean;
}

/** Circular icon badge for each item in the profile sidebar navigation. */
export function SidebarItemIcon({ item, active }: SidebarItemIconProps) {
  const { Icon, iconClassName } = SIDEBAR_ICON_MAP[item.id];

  const circleClass = cn(
    "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
    active && item.iconTheme === "black" && "bg-white text-black",
    !active && item.iconTheme === "black" && "bg-black text-white",
    item.iconTheme === "blue" &&
      (active ? "bg-[#3b57f7] text-white" : "bg-[#273ccd] text-white"),
    item.iconTheme === "light" &&
      (active
        ? "bg-white text-black"
        : "bg-zinc-200/80 text-zinc-700 ring-1 ring-zinc-300/60")
  );

  return (
    <span className={circleClass}>
      <Icon className={cn("size-4", iconClassName)} />
    </span>
  );
}
