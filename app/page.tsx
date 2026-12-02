import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import {requireAuth} from "@/modules/auth/actions";
import {UserButton} from "@/modules/auth/components/user-button";

export default function Home() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="flex flex-1 items-center justify-center text-sm text-muted-foreground"
        >
          Loading your workspace...
        </div>
      }
    >
      <AuthenticatedHome />
    </Suspense>
  );
}

async function AuthenticatedHome() {
  const session = await requireAuth();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <UserButton user={session.user} />
      <ModeToggle/>
    </div>
  );
}
