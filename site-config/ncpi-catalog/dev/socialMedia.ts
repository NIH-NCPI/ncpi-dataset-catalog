import { GitHubIcon } from "@databiosphere/findable-ui/lib/components/common/CustomIcon/components/GitHubIcon/gitHubIcon";
import { SocialMedia } from "@databiosphere/findable-ui/lib/components/Layout/components/Header/common/entities";

export const SOCIALS = {
  GITHUB: {
    label: "GitHub",
    url: "https://github.com/NIH-NCPI/ncpi-dataset-catalog",
  },
};

export const socialMedia: SocialMedia = {
  socials: [
    {
      ...SOCIALS.GITHUB,
      Icon: GitHubIcon,
    },
  ],
};
