import { prisma } from "@/src/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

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
    include: {
      owner: {
        select: {
          email: true,
        },
      },
      _count: {
        select: {
          conversations: true,
        },
      },
    },
  });

  if (!agent) {
    notFound();
  }

  return (
    <main className="p-8 max-w-3xl">
      <h1 className="text-4xl font-bold mb-2">{agent.name}</h1>

      <p className="text-sm text-gray-500 mb-6">
        by {agent.owner.email}
        {!agent.isPublic && " · Private"}
      </p>

      <p className="mb-6">{agent.description}</p>

      {agent.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {agent.tags.map((tag) => (
            <span key={tag} className="text-xs border rounded px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-4 text-sm text-gray-500 mb-6">
        <span>{agent._count.conversations} conversations</span>
      </div>

      <Link
        href={`/agent/${agent.id}/chat`}
        className="inline-block border px-6 py-3 rounded font-bold mb-8"
      >
        Chat with Agent
      </Link>

      <div className="border rounded p-4">
        <p className="text-sm text-gray-500 mb-2">Agent ID</p>
        <p className="font-mono">{agent.id}</p>
      </div>
    </main>
  );
}
