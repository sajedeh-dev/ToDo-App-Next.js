import { getSession } from "next-auth/react";

// getServerSideProps for pages that need a signed-in user
export async function requireSession({ req }) {
  const session = await getSession({ req });

  if (!session) {
    return { redirect: { destination: "/signin", permanent: false } };
  }

  return { props: {} };
}
