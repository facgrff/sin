import { prisma } from "@/src/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function AgentChatPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const agent = await prisma.agent.findUnique({
    where: { id },
    select: { id: true, name: true },
  });

  if (!agent) {
    notFound();
  }

  return (
    <main className="p-8 max-w-2xl">
      <Link href={`/agent/${agent.id}`} className="text-sm text-gray-500">
        &larr; Back to {agent.name}
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-4">Chat with {agent.name}</h1>

      <div className="border rounded p-6 text-gray-600">
        Chat is not wired up yet — this is next on the plan (Conversation /
        Message models already exist in the schema, the OpenRouter call and
        UI are next).
      </div>
    </main>
  );
}
