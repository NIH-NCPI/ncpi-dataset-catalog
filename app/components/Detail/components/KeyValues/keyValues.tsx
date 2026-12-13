import { Stack, StackProps } from "@mui/material";
import { JSX } from "react";

/**
 * Renders key-value pairs in a column, 16px apart.
 * @param props - Stack props.
 * @returns Key-value pairs wrapper.
 */
export const KeyValues = (props: StackProps): JSX.Element => {
  return <Stack spacing={4} useFlexGap {...props} />;
};
