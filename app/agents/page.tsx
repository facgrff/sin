import { cookies } from "next/headers";
import { verifyToken } from "@/src/lib/jwt";
import { prisma } from "@/src/lib/prisma";
import { redirect } from "next/navigation";

export default async function AgentsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  let payload: any;

  try {
    payload = verifyToken(token);
  } catch {
    redirect("/login");
  }

  const agents = await prisma.agent.findMany({
    where: {
      ownerId: payload.userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        My Agents
      </h1>

      {agents.length === 0 && (
        <p>No agents yet.</p>
      )}

      {agents.map((agent) => (
        <div
          key={agent.id}
          className="border rounded p-4 mb-4"
        >
          <h2 className="font-bold">{agent.name}</h2>
          <p>{agent.description}</p>
        </div>
      ))}
    </main>
  );
}
