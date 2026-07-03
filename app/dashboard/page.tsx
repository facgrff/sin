import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/src/lib/jwt";
import { prisma } from "@/src/lib/prisma";

export default async function DashboardPage() {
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

  const agentCount = await prisma.agent.count({
    where: {
      ownerId: payload.userId,
    },
  });

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="border rounded p-6 max-w-md">
        <p className="mb-4">
          Total Agents: <strong>{agentCount}</strong>
        </p>

        <div className="flex gap-4">
          <a
            href="/agents"
            className="border px-4 py-2 rounded"
          >
            View Agents
          </a>

          <a
            href="/agents/create"
            className="border px-4 py-2 rounded"
          >
            Create Agent
          </a>
        </div>
      </div>
    </main>
  );
}
