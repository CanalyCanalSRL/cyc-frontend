import { NextComponentType, NextPageContext } from "next";
import type { AppProps } from "next/app";
import { Fragment, FunctionComponent } from "react";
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

  // Allows for conditionally setting a guard to be hoisted per page
  const Guard = Component.Guard || Fragment;

  return (
    <Fragment>
      <Provider>
        <div className="min-h-screen bg-[var(--color-bg)] text-white">
          <main className="min-h-screen">
            <Guard>
              <Component {...pageProps} />
            </Guard>
          </main>
        </div>
      </Provider>
    </Fragment>
  );
}

export default MyApp;
