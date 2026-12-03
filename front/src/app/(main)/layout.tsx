"use client";
import ProtectedRoutesComp from "@/presentation/components/auth/ProtectedRoutes";
import MenuBar from "@/presentation/components/menuBar/MenuBar";
import "./layout.scss"

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoutesComp>
      <div className="flex main-layout">
        <MenuBar />
        <main>{children}</main>
      </div>
    </ProtectedRoutesComp>
  );
}
