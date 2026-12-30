import Head from "next/head";
import Link from "next/link";
import Button from "../components/element/Button";
import GlassCard from "../components/element/GlassCard";
import { APP_NAME } from "../utils/site";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center p-5">
      <Head>
        <title>{`Page not found | ${APP_NAME}`}</title>
      </Head>
      <GlassCard className="max-w-md p-10 text-center">
        <h1 className="font-display text-4xl">This page does not exist.</h1>
        <p className="mt-3 text-ink-muted">
          The link may be old or mistyped.
        </p>
        <Button as={Link} href="/" className="mt-7">
          Go home
        </Button>
      </GlassCard>
    </main>
  );
}
