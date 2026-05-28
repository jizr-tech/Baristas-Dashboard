import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SidebarNav, type SectionKey } from "@/components/admin/sidebar-nav";
import { Overview } from "@/components/admin/overview";
import { Orders, Menu, Inventory, Staff } from "@/components/admin/other-sections";
import { CustomersPage, ReportsPage, SettingsPage } from "@/components/admin/pages";
import { EquipmentPage } from "@/components/admin/equipment";
import { Topbar } from "@/components/admin/topbar";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [section, setSection] = useState<SectionKey>("overview");
  const [shiftActive, setShiftActive] = useState(false);

  return (
    <div className="min-h-screen flex bg-background">
      <SidebarNav active={section} onChange={setSection} />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar shiftActive={shiftActive} onStartShift={() => setShiftActive(true)} />

        <main className="flex-1 p-6 md:p-8 overflow-x-hidden">
          {section === "overview" && <Overview />}
          {section === "orders" && <Orders />}
          {section === "menu" && <Menu />}
          {section === "inventory" && <Inventory />}
          {section === "staff" && <Staff />}
          {section === "customers" && <CustomersPage />}
          {section === "equipment" && <EquipmentPage />}
          {section === "reports" && <ReportsPage />}
          {section === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
