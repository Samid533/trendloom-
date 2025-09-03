
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { authService } from '../services/authService';

interface AppSettings {
  companyName: string;
}

interface AppContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (isAuth: boolean) => void;
  settings: AppSettings;
  setSettings: (settings: AppSettings) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!authService.getCurrentUser());
  
  const [settings, setSettingsState] = useState<AppSettings>(() => {
    const savedSettings = localStorage.getItem('trendloom_settings');
    return savedSettings ? JSON.parse(savedSettings) : { companyName: 'TrendLoom' };
  });

  useEffect(() => {
    localStorage.setItem('trendloom_settings', JSON.stringify(settings));
    document.title = `${settings.companyName} - Fashion Catalog`;
  }, [settings]);

  const setSettings = (newSettings: AppSettings) => {
    setSettingsState(newSettings);
  };

  const logout = () => {
    authService.logout();
    setIsAuthenticated(false);
  };

  return (
    <AppContext.Provider value={{ isAuthenticated, setIsAuthenticated, settings, setSettings, logout }}>
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export { AppProvider, useAppContext };
