import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b px-6 py-3">
      <Link href="/" className="font-semibold">
        NextProject
      </Link>
      <nav className="flex gap-4 text-sm">
        <Link href="/dashboard" className="hover:underline">
          Dashboard
        </Link>
        <Link href="/login" className="hover:underline">
          Login
        </Link>
      </nav>
    </header>
  );
}
