import { getSession } from "next-auth/react";
import LandingPage from "../components/template/LandingPage";

export default function Home() {
  return <LandingPage />;
}

export async function getServerSideProps({ req }) {
  const session = await getSession({ req });

  if (session) {
    return { redirect: { destination: "/dashboard", permanent: false } };
  }

  return { props: {} };
}
