import Head from "next/head";
import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import { FiLogOut } from "react-icons/fi";
import { toast } from "react-toastify";

import { useAppData } from "../../context/AppData";
import { request } from "../../utils/request";
import Avatar from "../element/Avatar";
import Button from "../element/Button";
import Field from "../element/Field";
import GlassCard from "../element/GlassCard";
import { Cube, Ring, Sphere } from "../element/GlassShapes";
import { APP_NAME } from "../../utils/site";

const FIELDS = [
  { name: "name", label: "Name", autoComplete: "given-name", required: true },
  {
    name: "lastName",
    label: "Last name",
    autoComplete: "family-name",
    required: true,
  },
  { name: "contact", label: "Contact", placeholder: "Phone or social link" },
  { name: "position", label: "Position", placeholder: "What you do" },
];

function ProfilePage() {
  const { profile, setProfile } = useAppData();
  const [form, setForm] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setForm(
      Object.fromEntries(FIELDS.map(({ name }) => [name, profile[name] || ""]))
    );
  }, [profile]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const res = await request("/api/profile", "PUT", form);
    setIsSaving(false);
    if (!res) return;
    setProfile(res.data);
    toast.success("Profile saved");
  };

  const isChanged =
    form && FIELDS.some(({ name }) => form[name] !== (profile[name] || ""));
  const fullName = [profile?.name, profile?.lastName].filter(Boolean).join(" ");

  return (
    <>
      <Head>
        <title>{`Profile | ${APP_NAME}`}</title>
      </Head>
      <h1 className="mb-5 font-display text-4xl sm:text-5xl">Your profile</h1>

      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="relative flex flex-col items-center overflow-hidden bg-gradient-to-b from-pastel-lilac/80 to-white/40 p-8 text-center">
          <Sphere className="absolute -left-6 top-6 h-24 w-24 animate-float" />
          <Cube className="absolute -right-3 top-3 h-20 w-20 animate-float [animation-delay:-3s]" />
          <Ring className="absolute -bottom-6 -right-4 h-28 w-28 animate-float [animation-delay:-5s]" />
          <Avatar profile={profile} className="relative h-28 w-28 text-4xl" />
          <p className="relative mt-5 text-xl font-bold">
            {fullName || (profile ? "Add your name" : "\u00a0")}
          </p>
          {profile?.position && (
            <p className="relative text-ink-muted">{profile.position}</p>
          )}
          <p className="relative mt-1 max-w-full break-words text-sm text-ink-muted">
            {profile?.email}
          </p>
          <Button
            variant="secondary"
            className="relative mt-8"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <FiLogOut aria-hidden="true" /> Log out
          </Button>
        </GlassCard>

        <GlassCard
          as="form"
          onSubmit={submitHandler}
          className="p-6 sm:p-8 lg:col-span-2"
        >
          <h2 className="mb-5 text-lg font-bold">Details</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {FIELDS.map((field) => (
              <Field
                key={field.name}
                {...field}
                disabled={!form}
                value={form?.[field.name] || ""}
                onChange={(e) =>
                  setForm({ ...form, [field.name]: e.target.value })
                }
              />
            ))}
          </div>
          <Button
            type="submit"
            className="mt-7"
            disabled={!isChanged || isSaving}
          >
            {isSaving ? "Saving..." : "Save changes"}
          </Button>
        </GlassCard>
      </div>
    </>
  );
}

export default ProfilePage;
