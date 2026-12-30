import Layout from "../components/layout/Layout";
import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  const page = <Component {...pageProps} />;

  return (
    <SessionProvider session={pageProps.session}>
      {/* Signed-in pages set `appLayout` to get the sidebar and shared data */}
      {Component.appLayout ? <Layout>{page}</Layout> : page}
      <ToastContainer />
    </SessionProvider>
  );
}

export default MyApp;
