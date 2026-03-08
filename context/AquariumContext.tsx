"use client";

import { createContext, useContext, useState } from 'react';

interface AquariumContextType {
  isFilterOn: boolean;
  setIsFilterOn: (on: boolean) => void;
  scumLevel: number;
  setScumLevel: (level: number) => void;
}

const AquariumContext = createContext<AquariumContextType | undefined>(undefined);

export function AquariumProvider({ children }: { children: React.ReactNode }) {
  const [isFilterOn, setIsFilterOn] = useState(true);
  const [scumLevel, setScumLevel] = useState(0);

  return (
    <AquariumContext.Provider value={{ isFilterOn, setIsFilterOn, scumLevel, setScumLevel }}>
      {children}
    </AquariumContext.Provider>
  );
}

export function useAquarium() {
  const context = useContext(AquariumContext);
  if (!context) throw new Error('useAquarium must be used within AquariumProvider');
  return context;
}
