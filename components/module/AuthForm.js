import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import Button from "../element/Button";
import Field from "../element/Field";
import GlassCard from "../element/GlassCard";
import Logo from "../element/Logo";
import AuthMascot from "./AuthMascot";
import { APP_NAME } from "../../utils/site";

// Four-point stars behind the mascot: position, size and delay
const STARS = [
  "left-[12%] top-[14%] h-6 w-6",
  "right-[14%] top-[10%] h-9 w-9 [animation-delay:-1.2s]",
  "left-[22%] top-[30%] h-4 w-4 [animation-delay:-2.4s]",
  "right-[9%] top-[36%] h-5 w-5 [animation-delay:-3s]",
];

// Shared by the sign in and sign up pages.
// onSubmit receives { email, password } and returns whether it worked.
function AuthForm({
  title,
  subtitle,
  submitLabel,
  passwordAutoComplete,
  footer,
  noValidate,
  isNew, // sign up: the mascot waves hello
  onSubmit,
}) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSending, setIsSending] = useState(false);
  const [mood, setMood] = useState("idle");
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") router.replace("/dashboard");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMood(e.target.name);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSending(true);
    const isDone = await onSubmit(form);
    setMood(isDone ? "happy" : "sad");
    setIsSending(false);
  };

  const mascot = { mood, typed: form.email.length, waves: isNew };

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-5 py-5 sm:px-8">
      <Head>
        <title>{`${title} | ${APP_NAME}`}</title>
      </Head>
      <header>
        <Logo />
      </header>

      <main className="flex flex-1 items-center justify-center">
        <GlassCard className="relative grid w-full animate-rise max-w-md items-center gap-10 mt-16 p-6 sm:p-10 md:mt-0 md:max-w-none md:grid-cols-2">
          <div
            aria-hidden="true"
            className={`relative hidden h-full min-h-[28rem] items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-br md:flex ${
              isNew
                ? "from-pastel-peach via-pastel-orchid to-pastel-lilac"
                : "from-pastel-sky via-pastel-lilac to-pastel-orchid"
            }`}
          >
            {STARS.map((star) => (
              <svg
                key={star}
                viewBox="0 0 24 24"
                className={`absolute animate-twinkle fill-white ${star}`}
              >
                <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
              </svg>
            ))}
            <AuthMascot {...mascot} className="mb-10 w-[82%]" />
          </div>
          {/* On phones the mascot sits on top of the card */}
          <AuthMascot
            {...mascot}
            className="absolute bottom-full right-6 w-28 md:hidden"
          />
          <div>
            <h1 className="font-display text-4xl">{title}</h1>
            <p className="mt-2 text-ink-muted">{subtitle}</p>
            <form
              onSubmit={submitHandler}
              onFocus={(e) => setMood(e.target.name || "idle")}
              onBlur={() => setMood("idle")}
              noValidate={noValidate}
              className="mt-7 space-y-4"
            >
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={changeHandler}
              />
              <Field
                label="Password"
                name="password"
                type="password"
                autoComplete={passwordAutoComplete}
                required
                value={form.password}
                onChange={changeHandler}
              />
              <Button type="submit" disabled={isSending} className="w-full">
                {isSending ? "Please wait..." : submitLabel}
              </Button>
            </form>
            <p className="mt-6 text-center text-sm text-ink-muted">
              {footer.text}{" "}
              <Link
                href={footer.href}
                className="font-semibold text-brand-dark underline underline-offset-4"
              >
                {footer.link}
              </Link>
            </p>
          </div>
        </GlassCard>
      </main>
    </div>
  );
}

export default AuthForm;
