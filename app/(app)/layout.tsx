import { Navbar } from "@/components/navbar";
import { CelebrationManager } from "@/components/celebration-manager";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <CelebrationManager />
      <main className="container py-8">{children}</main>
    </div>
  );
}
