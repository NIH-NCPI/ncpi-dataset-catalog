import { NTagCell } from "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/NTagCell/nTagCell";
import { JSX } from "react";
import { ConsentTooltip } from "../../../Detail/components/ConsentTooltip/consentTooltip";

interface ConsentCodesCellProps {
  consentCode: string[];
  consentLongName: Record<string, string>;
  label: string;
}

export const ConsentCodesCell = ({
  consentCode,
  consentLongName,
  label,
}: ConsentCodesCellProps): JSX.Element => {
  return consentCode.length === 1 ? (
    <ConsentTooltip
      consentCode={consentCode[0]}
      consentLongName={consentLongName[consentCode[0]]}
    />
  ) : (
    <NTagCell label={label} values={consentCode} />
  );
};
