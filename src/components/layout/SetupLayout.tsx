import { Home, Package, Pencil, ShoppingBag, BarChart3 } from "lucide-react";
import { Outlet } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { useGameStateContext } from "@/context/useGameStateContext";
import { useTranslation } from "react-i18next";

const setupNav = [
  { to: "/setup", icon: Home, key: "setup_title" as const },
  { to: "/setup/shop", icon: ShoppingBag, key: "shop" as const },
  { to: "/setup/stats", icon: BarChart3, key: "statistics" as const },
  { to: "/setup/packages", icon: Package, key: "packages" as const },
  { to: "/setup/questions", icon: Pencil, key: "edit_questions" as const },
];

function SetupLayoutContent() {
  const { state } = useGameStateContext();
  const { isMobile, setOpenMobile } = useSidebar();
  const { t } = useTranslation(undefined, { lng: state.language });
  const handleNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="font-display text-lg text-gold">
            {t(($) => $["game_title"])}
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>{t(($) => $["settings"])}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {setupNav.map((item) => (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.to}
                        end={item.to === "/setup"}
                        className="w-full"
                        activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
                        onClick={handleNavClick}
                      >
                        <item.icon className="size-4" />
                        <span>{t(($) => $[item.key])}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="border-b border-border px-4 py-3 md:px-6">
          <SidebarTrigger />
        </header>
        <Outlet />
      </SidebarInset>
    </>
  );
}

export default function SetupLayout() {
  return (
    <SidebarProvider>
      <SetupLayoutContent />
    </SidebarProvider>
  );
}
