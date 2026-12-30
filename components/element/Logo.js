import Link from "next/link";
import { FiCheck } from "react-icons/fi";

function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-bold">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-soft">
        <FiCheck className="h-5 w-5" aria-hidden="true" />
      </span>
      Todo App
    </Link>
  );
}

export default Logo;
