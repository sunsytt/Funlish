import { createContext, useContext } from "react";

const SidebarMovilContext = createContext(() => {});

export function SidebarMovilProvider({ cerrarMenu, children }) {
  return (
    <SidebarMovilContext.Provider value={cerrarMenu}>
      {children}
    </SidebarMovilContext.Provider>
  );
}

export function useCerrarMenuMovil() {
  return useContext(SidebarMovilContext);
}