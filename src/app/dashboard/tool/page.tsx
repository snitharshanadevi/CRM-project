import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

export default function ToolPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold">Dashboard Tool</h1>
          <p className="mt-2 text-gray-600">
            This is the <code>/dashboard/tool</code> route.
          </p>
        </main>
      </div>
    </div>
  );
}
