import "@databiosphere/findable-ui";
import { Error as DXError } from "@databiosphere/findable-ui/lib/components/Error/error";
import { ErrorBoundary } from "@databiosphere/findable-ui/lib/components/ErrorBoundary/errorBoundary";
import { Head } from "@databiosphere/findable-ui/lib/components/Head/head";
import { AppLayout } from "@databiosphere/findable-ui/lib/components/Layout/components/AppLayout/appLayout.styles";
import { Floating } from "@databiosphere/findable-ui/lib/components/Layout/components/Floating/floating";
import { Main as DXMain } from "@databiosphere/findable-ui/lib/components/Layout/components/Main/main";
import { setFeatureFlags } from "@databiosphere/findable-ui/lib/hooks/useFeatureFlag/common/utils";
import { ConfigProvider as DXConfigProvider } from "@databiosphere/findable-ui/lib/providers/config";
import { DataDictionaryStateProvider } from "@databiosphere/findable-ui/lib/providers/dataDictionaryState/provider";
import { ExploreStateProvider } from "@databiosphere/findable-ui/lib/providers/exploreState";
import { FileManifestStateProvider } from "@databiosphere/findable-ui/lib/providers/fileManifestState";
import { ServicesProvider } from "@databiosphere/findable-ui/lib/providers/services/provider";
import { SystemStatusProvider } from "@databiosphere/findable-ui/lib/providers/systemStatus";
import { createAppTheme } from "@databiosphere/findable-ui/lib/theme/theme";
import { DataExplorerError } from "@databiosphere/findable-ui/lib/types/error";
import { ChatProvider } from "@databiosphere/findable-ui/lib/views/ResearchView/state/provider";
import { ThemeProvider as EmotionThemeProvider } from "@emotion/react";
import { createTheme, CssBaseline, Theme, ThemeProvider } from "@mui/material";
import { AppCacheProvider } from "@mui/material-nextjs/v16-pagesRouter";
import { createBreakpoints } from "@mui/system";
import { deepmerge } from "@mui/utils";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StyledHeader } from "app/components/Layout/components/Header/header.styles";
import { OgMeta } from "app/components/OgMeta/ogMeta";
import { config } from "app/config/config";
import { FEATURES } from "app/shared/entities";
import { NextPage } from "next";
import type { AppProps } from "next/app";
import { JSX, useEffect, useState } from "react";
import TagManager from "react-gtm-module";
import { Footer } from "../app/components/Layout/components/Footer/footer";
import { LAYOUT_ID } from "../app/components/Layout/constants";
import { getSearchApiUrl } from "../app/utils/searchApiUrl";
import { MultiTurnQueryProvider } from "../app/views/ResearchView/artifact/form";
import { PhoneTabProvider } from "../app/views/ResearchView/phone/provider";
import { getPhoneTabKey } from "../app/views/ResearchView/phone/utils";
import { BREAKPOINTS } from "../site-config/common/constants";

const FEATURE_FLAGS = Object.values(FEATURES);

export interface PageProps {
  compactFooter?: boolean;
  entityListType?: string;
  homePage?: boolean;
  pageDescription?: string;
  pageTitle?: string;
}

export type NextPageWithComponent = NextPage & {
  Main?: React.ComponentType<{ children?: React.ReactNode }>;
};

export type AppPropsWithComponent = AppProps & {
  Component: NextPageWithComponent;
};

setFeatureFlags(FEATURE_FLAGS);

function MyApp(props: AppPropsWithComponent): JSX.Element {
  const { Component, pageProps, router } = props;
  // Set up the site configuration, layout and theme.
  const appConfig = config();

  const { ai, analytics, layout, redirectRootToPath, themeOptions } = appConfig;
  const { gtmAuth, gtmId, gtmPreview } = analytics || {};
  const { floating, header } = layout || {};
  const theme = createAppTheme(themeOptions);
  const {
    compactFooter = false,
    entityListType = "platforms",
    homePage,
    pageDescription,
    pageTitle,
  } = pageProps as PageProps;
  const Main = Component.Main || DXMain;
  const aiUrl = getSearchApiUrl(ai?.url);
  const [queryClient] = useState(() => new QueryClient());

  // Initialize Google Tag Manager.
  useEffect(() => {
    if (gtmId) {
      TagManager.initialize({ auth: gtmAuth, gtmId, preview: gtmPreview });
    }
  }, [gtmAuth, gtmId, gtmPreview]);

  if (!aiUrl) throw new Error("AI URL is not defined in the configuration.");

  return (
    <QueryClientProvider client={queryClient}>
      <AppCacheProvider {...props}>
        <EmotionThemeProvider theme={theme}>
          <ThemeProvider theme={theme}>
            <DXConfigProvider
              config={appConfig}
              entityListType={entityListType}
            >
              <Head pageTitle={pageTitle} />
              <OgMeta
                appTitle={appConfig.appTitle}
                browserURL={appConfig.browserURL}
                pageDescription={pageDescription}
                pageTitle={pageTitle}
              />
              <CssBaseline />
              <ServicesProvider>
                <SystemStatusProvider>
                  <AppLayout id={LAYOUT_ID}>
                    <ThemeProvider
                      theme={(theme: Theme): Theme =>
                        createTheme(
                          deepmerge(theme, {
                            breakpoints: createBreakpoints(BREAKPOINTS),
                          })
                        )
                      }
                    >
                      <StyledHeader {...header} transparent={homePage} />
                    </ThemeProvider>
                    <ChatProvider initialArgs={ai?.prompt} url={aiUrl}>
                      <MultiTurnQueryProvider>
                        <ExploreStateProvider entityListType={entityListType}>
                          <DataDictionaryStateProvider>
                            <FileManifestStateProvider>
                              {/* Above Main, which differs between the Research page and a
                                study page: the phone tab outlives a move between the Research
                                pages, so going back from a study reopens the Results tab. */}
                              <PhoneTabProvider
                                key={getPhoneTabKey(router.pathname)}
                              >
                                <Main>
                                  <ErrorBoundary
                                    fallbackRender={({
                                      error,
                                      reset,
                                    }: {
                                      error: DataExplorerError;
                                      reset: () => void;
                                    }): JSX.Element => (
                                      <DXError
                                        errorMessage={error.message}
                                        requestUrlMessage={
                                          error.requestUrlMessage
                                        }
                                        rootPath={redirectRootToPath}
                                        onReset={reset}
                                      />
                                    )}
                                  >
                                    <Component {...pageProps} />
                                    <Floating {...floating} />
                                  </ErrorBoundary>
                                </Main>
                              </PhoneTabProvider>
                            </FileManifestStateProvider>
                          </DataDictionaryStateProvider>
                        </ExploreStateProvider>
                      </MultiTurnQueryProvider>
                    </ChatProvider>
                    <Footer compact={compactFooter} />
                  </AppLayout>
                </SystemStatusProvider>
              </ServicesProvider>
            </DXConfigProvider>
          </ThemeProvider>
        </EmotionThemeProvider>
      </AppCacheProvider>
    </QueryClientProvider>
  );
}

export default MyApp;
