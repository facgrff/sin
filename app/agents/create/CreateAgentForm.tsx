"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateAgentForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [avatar, setAvatar] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    try {
      const res = await fetch("/api/agents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          systemPrompt,
          avatar: avatar || undefined,
          tags,
          isPublic,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to create agent");
        return;
      }

      const agent = await res.json();
      router.push(`/agent/${agent.id}`);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="text-red-600 text-sm border border-red-300 bg-red-50 rounded p-2">
          {error}
        </p>
      )}

      <input
        className="border p-2 w-full"
        placeholder="Agent Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <textarea
        className="border p-2 w-full"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <textarea
        className="border p-2 w-full"
        placeholder="System Prompt"
        value={systemPrompt}
        onChange={(e) => setSystemPrompt(e.target.value)}
        required
      />

      <input
        className="border p-2 w-full"
        placeholder="Avatar URL (optional)"
        value={avatar}
        onChange={(e) => setAvatar(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="Tags, comma separated (e.g. crypto, research)"
        value={tagsInput}
        onChange={(e) => setTagsInput(e.target.value)}
      />

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={isPublic}
          onChange={(e) => setIsPublic(e.target.checked)}
        />
        Make this agent public (visible in Explore)
      </label>

      <button
        type="submit"
        className="border px-4 py-2 disabled:opacity-50"
        disabled={submitting}
      >
        {submitting ? "Creating..." : "Create Agent"}
      </button>
    </form>
  );
}
