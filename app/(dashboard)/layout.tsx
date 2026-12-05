import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { requireAuth } from "@/modules/auth/actions";
import { UserButton } from "@/modules/auth/components/user-button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 bg-background">
      <aside className="flex w-56 shrink-0 flex-col border-r border-border">
        <div className="border-b border-border px-4 py-4">
          <Logo href="/agents" />
        </div>
        <nav className="flex flex-col gap-1 p-3">
          <Link
            href="/agents"
            className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
          >
            My Agents
          </Link>
          <Link
            href="/agents/new"
            className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
          >
            New Agent
          </Link>
        </nav>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border p-3">
          <Suspense fallback={<UserButtonSkeleton />}>
            <SidebarUser />
          </Suspense>
          <ModeToggle />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}

// Reads the session cookie, so it streams in behind the Suspense boundary
// instead of blocking the whole layout (and every page under it).
async function SidebarUser() {
  const session = await requireAuth();
  return <UserButton user={session.user} />;
}

function UserButtonSkeleton() {
  return (
    <div className="flex items-center gap-2">
      <Skeleton className="size-8 rounded-full" />
      <Skeleton className="h-4 w-20" />
    </div>
  );
}
