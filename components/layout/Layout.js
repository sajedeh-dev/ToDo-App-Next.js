import Link from "next/link";
import { useRouter } from "next/router";
import { signOut } from "next-auth/react";
import {
  FiColumns,
  FiHome,
  FiLogOut,
  FiPlus,
  FiSearch,
  FiUser,
} from "react-icons/fi";

import { AppDataProvider, useAppData } from "../../context/AppData";
import Avatar from "../element/Avatar";
import Button from "../element/Button";
import { Cube, Sphere } from "../element/GlassShapes";
import { APP_NAME } from "../../utils/site";
import { LogoMark } from "../element/Logo";

const LINKS = [
  { href: "/dashboard", label: "Home", icon: FiHome },
  { href: "/board", label: "Board", icon: FiColumns },
  { href: "/profile", label: "Profile", icon: FiUser },
];

function NavLink({ href, label, icon: Icon }) {
  const isActive = useRouter().pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className="group flex flex-col items-center gap-1 text-xs font-semibold"
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition ${
          isActive
            ? "border-transparent bg-brand-gradient text-white shadow-soft"
            : "border-white/80 bg-white/50 group-hover:bg-white"
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      {label}
    </Link>
  );
}

function Sidebar() {
  return (
    <aside className="sticky top-4 hidden h-[calc(100vh-4.25rem)] w-20 shrink-0 flex-col items-center justify-between rounded-glass border border-white/70 bg-white/35 py-5 lg:flex">
      <Link
        href="/dashboard"
        aria-label={`${APP_NAME} home`}
        className="rounded-2xl"
      >
        <LogoMark className="h-12 w-12 drop-shadow-sm" />
      </Link>
      <nav aria-label="Main" className="flex flex-col gap-5">
        {LINKS.map((link) => (
          <NavLink key={link.href} {...link} />
        ))}
      </nav>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="flex flex-col items-center gap-1 rounded-xl p-2 text-xs font-semibold text-ink-muted transition hover:text-ink"
      >
        <FiLogOut className="h-5 w-5" aria-hidden="true" />
        Log out
      </button>
    </aside>
  );
}

function BottomNav() {
  const { newTask } = useAppData();
  const [home, board, profile] = LINKS;

  return (
    <nav
      aria-label="Main"
      className="glass-strong fixed inset-x-4 bottom-4 z-30 flex items-center justify-around px-2 py-2.5 lg:hidden"
    >
      <NavLink {...home} />
      <NavLink {...board} />
      <button
        type="button"
        onClick={() => newTask()}
        className="flex flex-col items-center gap-1 text-xs font-semibold"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
          <FiPlus className="h-6 w-6" aria-hidden="true" />
        </span>
        New
      </button>
      <NavLink {...profile} />
    </nav>
  );
}

function Topbar() {
  const router = useRouter();
  const { query, setQuery, newTask, profile } = useAppData();

  // The board filters while typing; from other pages Enter opens it
  const searchHandler = (e) => {
    e.preventDefault();
    if (router.pathname !== "/board") router.push("/board");
  };

  return (
    <header className="flex items-center gap-3">
      <form
        role="search"
        onSubmit={searchHandler}
        className="relative w-full max-w-md"
      >
        <FiSearch
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 w-full rounded-full border border-white/80 bg-white/55 pl-12 pr-4 shadow-soft transition placeholder:text-ink-muted focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
        />
      </form>
      <Button
        onClick={() => newTask()}
        className="ml-auto hidden shrink-0 lg:inline-flex"
      >
        <FiPlus className="h-4 w-4" aria-hidden="true" />
        New task
      </Button>
      <Link href="/profile" aria-label="Profile" className="ml-auto rounded-full lg:ml-0">
        <Avatar profile={profile} />
      </Link>
    </header>
  );
}

function Layout({ children }) {
  const { pathname } = useRouter();

  return (
    <AppDataProvider>
      <a
        href="#main"
        className="sr-only z-40 rounded-full bg-white font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-5 focus:py-3"
      >
        Skip to content
      </a>
      <div className="relative mx-auto max-w-[90rem] lg:p-4">
        <div className="lg:glass-flat relative flex min-h-screen gap-6 lg:min-h-[calc(100vh-2.25rem)] lg:p-4">
          <Sidebar />
          <div className="min-w-0 flex-1 space-y-7 px-4 pb-32 pt-4 sm:px-6 lg:px-2 lg:pb-4 lg:pt-1">
            <Topbar />
            <main
              id="main"
              tabIndex={-1}
              key={pathname}
              className="animate-fade focus:outline-none"
            >
              {children}
            </main>
          </div>
        </div>
        <div className="pointer-events-none hidden lg:block">
          <Sphere className="fixed bottom-40 left-1 h-14 w-14 animate-float" />
          <Cube className="fixed left-0 top-28 h-12 w-12 animate-float [animation-delay:-3s]" />
        </div>
      </div>
      <BottomNav />
    </AppDataProvider>
  );
}

export default Layout;
