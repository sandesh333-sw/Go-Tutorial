import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <div className="mb-4 text-7xl">🐹</div>
        <h1 className="text-4xl font-extrabold tracking-tight">404</h1>
        <p className="mt-2 text-muted-foreground">
          This Gopher wandered off the map. The page you're looking for doesn't
          exist.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/">
            <Button variant="outline">Home</Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="gradient">Go to dashboard</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
