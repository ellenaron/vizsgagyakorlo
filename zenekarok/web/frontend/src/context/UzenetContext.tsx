import React, { createContext, useContext, useState, type ReactNode } from "react";
import { type Uzenet } from "../types/uzenet";

type UzenetContextErtek = {
  uzenet: Uzenet;
  setUzenet: React.Dispatch<React.SetStateAction<Uzenet>>;
  megjelenitve: boolean;
  setMegjelenitve: React.Dispatch<React.SetStateAction<boolean>>;
};

const UzenetContext = createContext<UzenetContextErtek | undefined>(undefined);

export function UzenetProvider({ children }: { children: ReactNode }) {
  const [uzenet, setUzenet] = useState<Uzenet>({id: 0, szoveg: null, tipus: "info" });
  const [megjelenitve, setMegjelenitve] = useState<boolean>(false);

  return (
    <UzenetContext.Provider
      value={{ uzenet, setUzenet, megjelenitve, setMegjelenitve }}
    >
      {children}
    </UzenetContext.Provider>
  );
}

export function useUzenet() {
  const context = useContext(UzenetContext);

  if (context === undefined) {
    throw new Error("A useUzenet csak UzenetProvideren belül használható.");
  }

  return context;
}
