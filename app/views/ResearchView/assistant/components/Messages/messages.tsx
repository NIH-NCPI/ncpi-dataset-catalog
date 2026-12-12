import {
  BREAKPOINT_FN_NAME,
  useBreakpointHelper,
} from "@databiosphere/findable-ui/lib/hooks/useBreakpointHelper";
import { SVG_ICON_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/svgIcon";
import { useScroll } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Messages/hooks/UseScroll/hook";
import { StyledStack } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Messages/messages.styles";
import { MessageSelector } from "@databiosphere/findable-ui/lib/views/ResearchView/assistant/components/Messages/selector/messageSelector";
import { isAssistantMessage } from "@databiosphere/findable-ui/lib/views/ResearchView/state/guards/guards";
import { AssistantMessage } from "@databiosphere/findable-ui/lib/views/ResearchView/state/types";
import { Fragment, JSX } from "react";
import { Response } from "../../../types/response";
import { SeeAllButton } from "../SeeAllButton/seeAllButton";
import { getSeeAllLabel } from "../SeeAllButton/utils";
import { StyledLoadingIcon } from "./messages.styles";
import { Props } from "./types";

/**
 * Renders the chat messages, as findable-ui's `Messages` does, with a "See all"
 * button after the last message below the sm breakpoint, when it is an answer
 * that found results, and a loading icon there while a search runs. From sm up
 * the results, and their loading icon, are beside the conversation.
 * @param props - Component props.
 * @param props.state - Chat state.
 * @returns The messages list, or null with no messages.
 */
export const Messages = ({ state }: Props): JSX.Element | null => {
  const ref = useScroll([state.messages]);
  const bpDownSm = useBreakpointHelper(BREAKPOINT_FN_NAME.DOWN, "sm");
  if (state.messages.length === 0) return null;
  const lastIndex = state.messages.length - 1;
  const last = state.messages[lastIndex];
  const seeAllLabel =
    bpDownSm && isAssistantMessage(last)
      ? getSeeAllLabel((last as AssistantMessage<Response>).response)
      : null;
  return (
    <StyledStack ref={ref} useFlexGap>
      {state.messages.map((message, index) => {
        const item = (
          <MessageSelector isLast={index === lastIndex} message={message} />
        );
        if (!isAssistantMessage(message)) {
          return <Fragment key={message.createdAt}>{item}</Fragment>;
        }
        const showSeeAll = index === lastIndex && seeAllLabel !== null;
        // An answer with no text renders nothing, so without the button it
        // needs no wrapper either: an empty one would add a gap to the stack.
        if (
          !(message as AssistantMessage<Response>).response.message &&
          !showSeeAll
        ) {
          return null;
        }
        // Every answer keeps the same wrapper, so a new message doesn't remount
        // the answers before it, and useScroll's observer on the last child
        // sees the answer grow along with its button.
        return (
          <div key={message.createdAt}>
            {item}
            {showSeeAll && <SeeAllButton label={seeAllLabel} />}
          </div>
        );
      })}
      {/* Below sm the results panel, with its loading icon, is on the other tab. */}
      {bpDownSm && state.status.loading && (
        <div aria-label="Searching" role="status">
          <StyledLoadingIcon fontSize={SVG_ICON_PROPS.FONT_SIZE.MEDIUM} />
        </div>
      )}
    </StyledStack>
  );
};
