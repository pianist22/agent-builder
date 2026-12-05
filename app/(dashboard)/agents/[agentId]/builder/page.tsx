import { Suspense } from "react";
import { BuilderPageContent } from "@/modules/agents/components/builder-page-content";
import { Spinner } from "@/components/ui/spinner";

export default function BuilderPage({
  params,
}: {
  params: Promise<{ agentId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center">
          <Spinner />
        </div>
      }
    >
      <Builder params={params} />
    </Suspense>
  );
}

// `params` is request data for a dynamic segment, so await it inside the boundary.
async function Builder({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params;
  return <BuilderPageContent agentId={agentId} />;
}
