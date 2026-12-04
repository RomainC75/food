"use client";
import ProtectedRoutesComp from "@/presentation/components/auth/ProtectedRoutes";
import "./layout.scss";
import AppTheme from "@/presentation/theme/AppTheme";
import SideMenu from "@/presentation/components/menuBar/SideMenu";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoutesComp>
      <div className="MainLayout flex main-layout">
        <AppTheme>
        {/* <MenuBar /> */}
        <SideMenu/>
        <main className="flex flex-1 w-full flex-col items-center justify-between py-4 px-6 bg-white dark:bg-black sm:items-start">
          {children}
        </main>
        </AppTheme>
      </div>
    </ProtectedRoutesComp>
  );
}
