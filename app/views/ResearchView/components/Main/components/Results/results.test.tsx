import {
  ChatState,
  MESSAGE_TYPE,
} from "@databiosphere/findable-ui/lib/views/ResearchView/state/types";
import { render, screen } from "@testing-library/react";
import { Results } from "./results";

// These views load findable-ui's markdown renderer, whose ESM-only packages Jest
// can't run; the error panel uses neither.
jest.mock("./components/QueryResults/queryResults", () => ({
  QueryResults: (): null => null,
}));
jest.mock("./components/NotFoundResults/notFoundResults", () => ({
  NotFoundResults: (): null => null,
}));

describe("Results", () => {
  it("shows a failed request's error", () => {
    const state: ChatState = {
      messages: [
        {
          createdAt: 0,
          error: "Search failed (502)",
          type: MESSAGE_TYPE.ERROR,
        },
      ],
      status: { loading: false },
    };
    render(<Results state={state} />);
    expect(
      screen.getByText("The request failed: Search failed (502)")
    ).toBeTruthy();
    expect(screen.queryByText("No results found.")).toBeNull();
  });
});
