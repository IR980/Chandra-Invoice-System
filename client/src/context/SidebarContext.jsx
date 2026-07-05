// import { createContext, useContext, useEffect, useState } from "react";

// const SidebarContext = createContext();

// export const SidebarProvider = ({ children }) => {
//   const [collapsed, setCollapsed] = useState(() => {
//     return JSON.parse(localStorage.getItem("sidebarCollapsed")) || false;
//   });

//   useEffect(() => {
//     localStorage.setItem("sidebarCollapsed", JSON.stringify(collapsed));
//   }, [collapsed]);

//   const toggleSidebar = () => {
//     setCollapsed((prev) => !prev);
//   };

//   return (
//     <SidebarContext.Provider
//       value={{
//         collapsed,
//         toggleSidebar,
//       }}
//     >
//       {children}
//     </SidebarContext.Provider>
//   );
// };

// export const useSidebar = () => useContext(SidebarContext);

import { createContext, useContext, useEffect, useState } from "react";

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("sidebarOpen");
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem("sidebarOpen", JSON.stringify(sidebarOpen));
  }, [sidebarOpen]);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <SidebarContext.Provider
      value={{
        sidebarOpen,
        toggleSidebar,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebar = () => useContext(SidebarContext);
