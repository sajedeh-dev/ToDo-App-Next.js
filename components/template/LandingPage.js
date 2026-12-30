import Head from "next/head";
import Link from "next/link";
import { FiArrowRight, FiColumns, FiMove, FiPieChart } from "react-icons/fi";

import Button from "../element/Button";
import GlassCard from "../element/GlassCard";
import Logo from "../element/Logo";
import BoardPreview from "../module/BoardPreview";
import { APP_NAME } from "../../utils/site";

const FEATURES = [
  {
    icon: FiColumns,
    title: "Four clear stages",
    text: "Todo, In Progress, Review and Done, side by side.",
    color: "bg-pastel-sky",
  },
  {
    icon: FiMove,
    title: "Drag it forward",
    text: "Pick a task up and drop it in its next stage.",
    color: "bg-pastel-peach",
  },
  {
    icon: FiPieChart,
    title: "See your progress",
    text: "Know what is done and what is left at a glance.",
    color: "bg-pastel-orchid",
  },
];

function LandingPage() {
  return (
    <div className="overflow-x-clip">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-10 px-5 py-5 sm:px-8">
        <Head>
          <title>{`${APP_NAME}: every task in its place`}</title>
          <meta
            name="description"
            content="Plan your tasks on one calm board, from Todo to Done."
          />
        </Head>

        <header className="flex items-center justify-between">
          <Logo />
          <Button as={Link} href="/signin" variant="secondary">
            Sign in
          </Button>
        </header>

        <main className="flex flex-1 flex-col justify-center gap-24">
          <section className="relative z-10 grid items-center gap-20 lg:grid-cols-2 lg:gap-12">
            <div className="animate-rise">
              <h1 className="text-balance font-display text-5xl leading-[1.08] sm:text-6xl xl:text-7xl">
                Every task in its place.
              </h1>
              <p className="mt-5 max-w-md text-lg text-ink-muted">
                Write it down, move it forward and see what is left. One calm
                board, from Todo to Done.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button as={Link} href="/signup">
                  Create your board
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button as={Link} href="/signin" variant="secondary">
                  I have an account
                </Button>
              </div>
            </div>
            <BoardPreview />
          </section>

          <GlassCard as="ul" className="grid animate-rise gap-6 p-6 [animation-delay:200ms] md:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text, color }) => (
              <li key={title} className="flex items-center gap-4">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${color}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-bold">{title}</h2>
                  <p className="text-sm text-ink-muted">{text}</p>
                </div>
              </li>
            ))}
          </GlassCard>
        </main>
      </div>
    </div>
  );
}

export default LandingPage;
