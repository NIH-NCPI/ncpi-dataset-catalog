import { FormEvent } from "react";

/**
 * Returns whether a page route is one of the Research pages, which share the phone tab.
 * @param pathname - Next.js route pattern, e.g. `/research/[researchType]`.
 * @returns True for the Research page and the study pages opened from its results.
 */
export function isResearchRoute(pathname: string): boolean {
  return pathname.startsWith("/research/");
}

/**
 * Returns the phone tab provider's key: it changes only when the app moves between
 * the Research pages and the rest of the site, so the tab starts on Conversation
 * each time the Research pages are entered and stays put while moving among them.
 * @param pathname - Next.js route pattern.
 * @returns Provider key.
 */
export function getPhoneTabKey(pathname: string): string {
  return isResearchRoute(pathname) ? "research" : "site";
}

/**
 * Returns whether a form was submitted by a suggestion chip, whose `data-query`
 * holds the query, rather than by the send button or the Enter key.
 * @param event - Form submit event.
 * @returns True when a chip submitted the form.
 */
export function isChipSubmit(event: FormEvent<HTMLFormElement>): boolean {
  const { submitter } = event.nativeEvent as SubmitEvent;
  return submitter instanceof HTMLElement && "query" in submitter.dataset;
}
