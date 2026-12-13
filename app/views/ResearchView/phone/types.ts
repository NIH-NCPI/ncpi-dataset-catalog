import { ReactNode } from "react";
import { PHONE_TAB } from "./constants";

export type PhoneTab = (typeof PHONE_TAB)[keyof typeof PHONE_TAB];

export interface PhoneTabContextValue {
  activeTab: PhoneTab;
  onSelectTab: (tab: PhoneTab) => void;
}

export interface PhoneTabProviderProps {
  children: ReactNode;
}
