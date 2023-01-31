import { NextComponentType, NextPageContext } from "next";
import type { AppProps } from "next/app";
import { Fragment, FunctionComponent } from "react";
import { Provider as ReduxProvider } from "react-redux";
import DefaultLayout from "../layouts/Default";
import store from "../state";
import "../styles/index.css";

function MyApp({
  Component,
  pageProps,
}: AppProps & {
  Component: NextComponentType<NextPageContext> & {
    Guard: FunctionComponent;
    Layout: FunctionComponent;
    Provider: FunctionComponent;
  };
}) {
  // Allows for conditionally setting a provider to be hoisted per page
  const Provider = Component.Provider || Fragment;

  // Allows for conditionally setting a layout to be hoisted per page
  const Layout = Component.Layout || DefaultLayout;

  // Allows for conditionally setting a guard to be hoisted per page
  const Guard = Component.Guard || Fragment;

  return (
    <Fragment>
      <ReduxProvider store={store}>
        <Provider>
          <Layout>
            <Guard>
              <Component {...pageProps} />
            </Guard>
          </Layout>
        </Provider>
      </ReduxProvider>
    </Fragment>
  );
}

export default MyApp;
