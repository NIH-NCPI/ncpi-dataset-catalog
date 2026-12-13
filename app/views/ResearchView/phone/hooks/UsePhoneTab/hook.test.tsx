import { renderHook } from "@testing-library/react";
import { JSX, ReactNode } from "react";
import { PHONE_TAB } from "../../constants";
import { PhoneTabProvider } from "../../provider";
import { usePhoneTab } from "./hook";

describe("usePhoneTab", () => {
  it("starts on the Conversation tab in PhoneTabProvider", () => {
    const { result } = renderHook(() => usePhoneTab(), {
      wrapper: ({ children }: { children: ReactNode }): JSX.Element => (
        <PhoneTabProvider>{children}</PhoneTabProvider>
      ),
    });
    expect(result.current.activeTab).toBe(PHONE_TAB.CONVERSATION);
  });

  it("throws outside PhoneTabProvider", () => {
    // React logs the error a render throws; keep the test output clean.
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    expect(() => renderHook(() => usePhoneTab())).toThrow(
      "usePhoneTab must be used in PhoneTabProvider"
    );
    consoleError.mockRestore();
  });
});
