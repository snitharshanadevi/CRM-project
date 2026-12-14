import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-lg border p-6 shadow-sm">
        <h1 className="mb-4 text-2xl font-bold">Login</h1>
        <p className="mb-6 text-sm text-gray-600">
          This is the <code>/login</code> route.
        </p>
        <Link
          href="/dashboard"
          className="block w-full rounded bg-black px-4 py-2 text-center text-white hover:bg-gray-800"
        >
          Go to Dashboard
        </Link>
      </div>
    </main>
  );
}
