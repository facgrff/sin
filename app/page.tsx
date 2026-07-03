import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-5xl mx-auto p-12">
      <div className="py-16">
        <h1 className="text-6xl font-bold mb-6">
          Nexus Spirit
        </h1>

        <p className="text-xl text-gray-600 mb-10 max-w-2xl">
          Sovereign Intelligence Network.
          Create, manage and interact with AI agents.
        </p>

        <div className="flex gap-4">
          <Link
            href="/register"
            className="border px-6 py-3 rounded"
          >
            Get Started
          </Link>

          <Link
            href="/agents"
            className="border px-6 py-3 rounded"
          >
            Browse Agents
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-16">
        <div className="border rounded p-6">
          <h2 className="font-bold mb-2">
            Create Agents
          </h2>

          <p>
            Build custom AI agents with their own
            instructions and behavior.
          </p>
        </div>

        <div className="border rounded p-6">
          <h2 className="font-bold mb-2">
            Manage Agents
          </h2>

          <p>
            Organize and manage all your agents
            from a single dashboard.
          </p>
        </div>

        <div className="border rounded p-6">
          <h2 className="font-bold mb-2">
            Sovereign Future
          </h2>

          <p>
            Built as the foundation for a future
            sovereign AI ecosystem.
          </p>
        </div>
      </div>
    </main>
  );
}
