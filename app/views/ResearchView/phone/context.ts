import { createContext } from "react";
import { PhoneTabContextValue } from "./types";

export const PhoneTabContext = createContext<PhoneTabContextValue | null>(null);
