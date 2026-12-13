import { useContext } from "react";
import { PhoneTabContext } from "../../context";
import { PhoneTabContextValue } from "../../types";

/**
 * Returns the active phone tab and a function to pick one.
 * @returns Phone tab context value.
 * @throws Error when called outside `PhoneTabProvider`.
 */
export const usePhoneTab = (): PhoneTabContextValue => {
  const value = useContext(PhoneTabContext);
  if (!value) throw new Error("usePhoneTab must be used in PhoneTabProvider");
  return value;
};
