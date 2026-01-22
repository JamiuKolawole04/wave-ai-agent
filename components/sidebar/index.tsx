"use client";

import {
  RiBankCard2Line,
  RiChatAiLine,
  RiScanLine,
  RiSettings3Line,
} from "@remixicon/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarTrigger,
} from "../ui/sidebar";
import { Logo } from "../logo";
import { useAuthToken } from "@/hooks/use-auth-token";
import { authClient } from "@/lib/auth-client";
import { NavUser } from "./nav-user";
import { NavMenu } from "./nav-menu";

const navMenu = [
  {
    title: "Home",
    url: "/home",
    icon: RiScanLine,
  },
  {
    title: "AI Chat",
    url: "/chat",
    icon: RiChatAiLine,
  },
  {
    title: "Billing",
    url: "/billing",
    icon: RiBankCard2Line,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: RiSettings3Line,
  },
];

export const AppSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  const router = useRouter();
  const { clearBearerToken } = useAuthToken();
  const [isSigningOut, setIsSigningOut] = useState<boolean>(false);

  const { useSession, signOut } = authClient;

  const { data: session, isPending } = useSession();

  const user = session?.user;

  const handleLogout = () => {
    if (isSigningOut) return;
    setIsSigningOut(true);

    signOut({
      fetchOptions: {
        onSuccess: () => {
          clearBearerToken();
          router.push("/auth/sign-in");
          setIsSigningOut(false);
        },

        onError: (ctx) => {
          toast.error(ctx.error.message);
          setIsSigningOut(false);
        },
      },
    });
  };

  return (
    <Sidebar variant="inset" {...props} className="z-[99]">
      <SidebarHeader>
        <div className="w-full flex items-center justify-between">
          <Logo url="/home" />
          <SidebarTrigger className="-ms-4" />
        </div>
        <hr className="border-border mx-2 -mt-px" />
      </SidebarHeader>

      <SidebarContent className="px-2 pt-2 overflow-x-hidden">
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <NavMenu items={navMenu} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <hr className="border-border mx-2 -mt-px" />
        <NavUser
          isLoading={isPending}
          user={{ name: user?.name || "", email: user?.email || "" }}
          isSigningOut={isSigningOut}
          onSignOut={handleLogout}
        />
      </SidebarFooter>
    </Sidebar>
  );
};
