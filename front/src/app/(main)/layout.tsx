"use client";
import ProtectedRoutesComp from "@/presentation/components/auth/ProtectedRoutes";
import MenuBar from "@/presentation/components/menuBar/MenuBar";
import "./layout.scss";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoutesComp>
      <div className="MainLayout flex main-layout">
        <MenuBar />
        <main className="flex flex-1 w-full flex-col items-center justify-between py-4 px-6 bg-white dark:bg-black sm:items-start">
          {children}
        </main>
      </div>
    </ProtectedRoutesComp>
  );
}
