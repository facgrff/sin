import Link from "next/link";
import { prisma } from "@/src/lib/prisma";

export default async function ExplorePage() {
  const agents = await prisma.agent.findMany({
    where: {
      isPublic: true,
    },
    orderBy: {
      createdAt: "desc",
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

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-2">Explore Agents</h1>
      <p className="text-gray-600 mb-6">
        Discover AI agents published by the community.
      </p>

      {agents.length === 0 && (
        <p>No public agents yet. Be the first to publish one.</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <Link
            key={agent.id}
            href={`/agent/${agent.id}`}
            className="border rounded p-4 hover:border-black transition-colors"
          >
            <h2 className="font-bold mb-1">{agent.name}</h2>

            <p className="text-sm text-gray-600 mb-3 line-clamp-3">
              {agent.description}
            </p>

            {agent.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {agent.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs border rounded px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex justify-between text-xs text-gray-500">
              <span>by {agent.owner.email}</span>
              <span>{agent._count.conversations} chats</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
