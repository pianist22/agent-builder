import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { requireUnauth } from "@/modules/auth/actions";
import { SignInForm } from "@/modules/auth/components/sign-in-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SignInPage() {
  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-background px-4 py-16">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mb-2 flex justify-center">
            <Logo showLabel={false} href="/login" />
          </div>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>Sign in to continue to Agent Builder</CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense
            fallback={
              <Button disabled className="w-full" size="lg">
                Continue with GitHub
              </Button>
            }
          >
            <UnauthenticatedSignIn />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}

async function UnauthenticatedSignIn() {
  await requireUnauth();
  return <SignInForm />;
}
