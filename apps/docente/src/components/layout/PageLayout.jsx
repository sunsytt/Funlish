import { useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { SidebarMovilProvider } from "./SidebarMovilContext";

export default function PageLayout({ children, sidebar, breadcrumbs }) {
  const [sidebarAbierto, setSidebarAbierto] = useState(false);

  return (
    <div className="flex h-screen bg-brand-sidebar overflow-hidden">
      {sidebarAbierto && (
        <div
          onClick={() => setSidebarAbierto(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0
          ${sidebarAbierto ? "translate-x-0" : "-translate-x-full"}`}
      >
        <SidebarMovilProvider cerrarMenu={() => setSidebarAbierto(false)}>
          {sidebar ?? <Sidebar />}
        </SidebarMovilProvider>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <TopBar breadcrumbs={breadcrumbs} onAbrirMenu={() => setSidebarAbierto(true)} />
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-brand-bgApp rounded-3xl mx-2 mb-2 sm:mx-4 sm:mb-4 min-w-0">
  <div className="min-w-0">{children}</div>
</main>
      </div>
    </div>
  );
}