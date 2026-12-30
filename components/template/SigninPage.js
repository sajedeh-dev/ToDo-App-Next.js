import { signIn } from "next-auth/react";
import { toast } from "react-toastify";
import AuthForm from "../module/AuthForm";

function SigninPage() {
  // AuthForm redirects to the dashboard once the session is ready
  const signInHandler = async ({ email, password }) => {
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (!res?.ok) {
      toast.error(res?.error || "Could not sign in. Please try again.");
      return false;
    }
    return true;
  };

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Sign in to open your board."
      submitLabel="Sign in"
      passwordAutoComplete="current-password"
      footer={{ text: "New here?", link: "Create an account", href: "/signup" }}
      noValidate // older accounts may not have a valid email format
      onSubmit={signInHandler}
    />
  );
}

export default SigninPage;
