import {
  LayoutDashboard,
  MessageSquareText,
  CalendarClock,
  BarChart3,
  FolderOpen,
  Layers,
  Users,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", href: "/", icon: LayoutDashboard },
    ],
  },
  {
    label: "Leads",
    items: [
      { title: "All Consultations", href: "/consultations", icon: MessageSquareText },
      { title: "Follow-ups", href: "/follow-ups", icon: CalendarClock },
      { title: "Analytics", href: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Content",
    items: [
      { title: "Projects", href: "/projects", icon: FolderOpen },
      { title: "Services", href: "/services", icon: Layers },
    ],
  },
  {
    label: "Settings",
    items: [
      { title: "Users", href: "/settings/users", icon: Users },
      { title: "Account", href: "/settings", icon: Settings },
    ],
  },
];
