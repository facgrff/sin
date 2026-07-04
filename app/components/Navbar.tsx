"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/logout", {
      method: "POST",
    });

    router.push("/login");
    router.refresh();
  }

  return (
    <nav className="border-b p-4">
      <div className="flex gap-6 items-center">
        <Link href="/">Home</Link>

        <Link href="/explore">
          Explore
        </Link>

	<Link href="/dashboard">
	Dashboard
	</Link>

        <Link href="/agents">
          My Agents
        </Link>

        <Link href="/agents/create">
          Create Agent
        </Link>

        <Link href="/login">
          Login
        </Link>

        <Link href="/register">
          Register
        </Link>

        <button
          onClick={handleLogout}
          className="cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
