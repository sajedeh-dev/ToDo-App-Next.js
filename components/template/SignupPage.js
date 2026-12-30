import { useRouter } from "next/router";
import { toast } from "react-toastify";
import { request } from "../../utils/request";
import AuthForm from "../module/AuthForm";

function SignupPage() {
  const router = useRouter();

  const signUpHandler = async (form) => {
    const res = await request("/api/auth/signup", "POST", form);
    if (!res) return false;
    toast.success("Account created! You can sign in now.");
    router.push("/signin");
    return true;
  };

  return (
    <AuthForm
      title="Create your board"
      subtitle="An email and a password is all you need."
      submitLabel="Create account"
      passwordAutoComplete="new-password"
      footer={{
        text: "Already have an account?",
        link: "Sign in",
        href: "/signin",
      }}
      isNew
      onSubmit={signUpHandler}
    />
  );
}

export default SignupPage;
