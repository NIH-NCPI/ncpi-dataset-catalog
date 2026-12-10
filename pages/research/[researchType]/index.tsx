import { GetStaticPaths, GetStaticProps } from "next";
import { ParsedUrlQuery } from "querystring";
import { JSX } from "react";
import { Artifact } from "../../../app/views/ResearchView/artifact/artifact";
import {
  RESEARCH_TYPE,
  ResearchType,
} from "../../../app/views/ResearchView/artifact/types";
import { Assistant } from "../../../app/views/ResearchView/assistant/assistant";
import { StyledMain } from "../../../app/views/ResearchView/components/Main/main.styles";
import { PhoneTabProvider } from "../../../app/views/ResearchView/phone/provider";

interface Params extends ParsedUrlQuery {
  researchType: ResearchType;
}

interface Props {
  compactFooter: boolean;
  pageTitle?: string;
  researchType: ResearchType;
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    fallback: false,
    paths: [
      { params: { researchType: RESEARCH_TYPE.RESULTS } },
      { params: { researchType: RESEARCH_TYPE.PLAN } },
    ],
  };
};

export const getStaticProps: GetStaticProps<Props, Params> = async ({
  params,
}) => {
  return {
    props: {
      compactFooter: true,
      pageTitle: "Research",
      researchType: params!.researchType,
    },
  };
};

const Page = ({ researchType }: Props): JSX.Element => {
  return (
    <PhoneTabProvider>
      <Assistant />
      <Artifact researchType={researchType} />
    </PhoneTabProvider>
  );
};

Page.Main = StyledMain;

export default Page;
