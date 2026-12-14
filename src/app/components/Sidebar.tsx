import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-56 border-r p-4">
      <nav className="flex flex-col gap-2 text-sm">
        <Link href="/dashboard" className="rounded px-3 py-2 hover:bg-gray-100">
          Overview
        </Link>
        <Link
          href="/dashboard/tool"
          className="rounded px-3 py-2 hover:bg-gray-100"
        >
          Tool
        </Link>
      </nav>
    </aside>
  );
}
