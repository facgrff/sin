import { prisma } from "@/src/lib/prisma";
import { notFound } from "next/navigation";

export default async function AgentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const agent = await prisma.agent.findUnique({
    where: {
      id,
    },
  });

  if (!agent) {
    notFound();
  }

  return (
    <main className="p-8 max-w-3xl">
      <h1 className="text-4xl font-bold mb-4">
        {agent.name}
      </h1>

      <p className="mb-8">
        {agent.description}
      </p>

      <div className="border rounded p-4">
        <p className="text-sm text-gray-500 mb-2">
          Agent ID
        </p>

        <p className="font-mono">
          {agent.id}
        </p>
      </div>
    </main>
  );
}
