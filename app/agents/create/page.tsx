import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CreateAgentForm from "./CreateAgentForm";

export default async function CreateAgentPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  return (
    <main className="p-8 max-w-xl">
      <h1 className="text-3xl font-bold mb-6">
        Create Agent
      </h1>

      <CreateAgentForm />
    </main>
  );
}
