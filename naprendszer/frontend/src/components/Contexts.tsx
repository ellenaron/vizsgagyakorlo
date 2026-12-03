import { createContext, useContext, useState } from "react";
import { type ErrMessContextType } from "../models/errMessContextType";

const ErrMessContext = createContext<ErrMessContextType | null>(null);

export function ErrMessProvider({ children } : { children: any }) {
    const [errMess, setErrMess] = useState<string | null>(null);
    return(
        <ErrMessContext value={{errMess, setErrMess}}>
            { children }
        </ErrMessContext>
    )
}

export const useErrMess = () => useContext(ErrMessContext);