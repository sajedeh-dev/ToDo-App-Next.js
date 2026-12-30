import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import Button from "../element/Button";
import Field from "../element/Field";
import GlassCard from "../element/GlassCard";
import { Cube, Ring, Sphere } from "../element/GlassShapes";
import Logo from "../element/Logo";

// Shared by the sign in and sign up pages. onSubmit receives { email, password }.
function AuthForm({
  title,
  subtitle,
  submitLabel,
  passwordAutoComplete,
  footer,
  noValidate,
  onSubmit,
}) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSending, setIsSending] = useState(false);
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") router.replace("/dashboard");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const changeHandler = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSending(true);
    await onSubmit(form);
    setIsSending(false);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-5 py-5 sm:px-8">
      <Head>
        <title>{`${title} | Todo App`}</title>
      </Head>
      <header>
        <Logo />
      </header>

      <main className="flex flex-1 items-center justify-center">
        <GlassCard className="grid w-full max-w-md items-center gap-10 p-6 sm:p-10 md:max-w-none md:grid-cols-2">
          <div
            aria-hidden="true"
            className="relative hidden h-full min-h-[24rem] overflow-hidden rounded-2xl bg-gradient-to-br from-pastel-sky via-pastel-orchid to-pastel-peach md:block"
          >
            <Cube className="absolute left-[14%] top-[34%] h-48 w-48 animate-float" />
            <Sphere className="absolute right-[10%] top-[12%] h-32 w-32 animate-float [animation-delay:-3s]" />
            <Ring className="absolute bottom-[6%] right-[8%] h-36 w-36 animate-float [animation-delay:-5s]" />
          </div>
          <div>
            <h1 className="font-display text-4xl">{title}</h1>
            <p className="mt-2 text-ink-muted">{subtitle}</p>
            <form
              onSubmit={submitHandler}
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
