import { JSX, useMemo, useState } from "react";
import { PHONE_TAB } from "./constants";
import { PhoneTabContext } from "./context";
import { PhoneTab, PhoneTabProviderProps } from "./types";

/**
 * Holds the Research pages' phone tab, shared by the conversation and the results panel.
 * The tab starts on Conversation and changes only when the user picks one; the app
 * remounts the provider, back on Conversation, when it enters the Research pages.
 * @param props - Component props.
 * @param props.children - Children.
 * @returns The phone tab provider.
 */
export const PhoneTabProvider = ({
  children,
}: PhoneTabProviderProps): JSX.Element => {
  const [activeTab, setActiveTab] = useState<PhoneTab>(PHONE_TAB.CONVERSATION);
  const value = useMemo(
    () => ({ activeTab, onSelectTab: setActiveTab }),
    [activeTab]
  );
  return (
    <PhoneTabContext.Provider value={value}>
      {children}
    </PhoneTabContext.Provider>
  );
};
