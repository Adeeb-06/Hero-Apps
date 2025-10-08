import { createContext, useEffect, useState } from "react";

export const AppContent = createContext();

export const AppProvider = ({ children }) => {
  const [installedApps, setInstalledApps] = useState(() => {
    const stored = localStorage.getItem("installedApps");
    return stored ? JSON.parse(stored) : [];
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("installedApps", JSON.stringify(installedApps));
  }, [installedApps]);

  const value = { installedApps, setInstalledApps ,isLoading, setIsLoading };
  return <AppContent.Provider value={value}>{children}</AppContent.Provider>;
};
