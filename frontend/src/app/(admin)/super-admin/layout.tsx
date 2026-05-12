"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUserFromToken, logout } from "@/lib/auth";
import DashboardLayout from "@/components/layout/dashboard-layout";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.push("/login");
      return;
    }

    const userData = getUserFromToken(token);

    if (userData?.role !== "SUPER_ADMIN") {
      router.push("/login");
      return;
    }

    setUser(userData);
    setAllowed(true);
  }, []);

  if (!allowed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <div className="w-12 h-12 border-4 border-white/10 border-t-[var(--neon-purple)] rounded-full animate-spin" />
        <p className="text-sm text-white/40">Checking access...</p>
      </div>
    );
  }

  return (
    <DashboardLayout
      variant="super-admin"
      user={
        user
          ? {
              name: user.username || user.email?.split("@")[0] || "Admin",
              email: user.email || "",
              role: "Super Admin",
              avatar: user.profilePicture,
            }
          : undefined
      }
      onLogout={() => {
        logout();
        router.push("/login");
      }}
    >
      {children}
    </DashboardLayout>
  );
}
