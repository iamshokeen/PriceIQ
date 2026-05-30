import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar />
      <main className="ml-[260px] min-h-screen flex flex-col">
        <Topbar />
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto w-full">{children}</div>
      </main>
    </>
  );
}
