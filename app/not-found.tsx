import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-12 text-center">
      <h1 className="text-5xl font-bold mb-4">
        404
      </h1>

      <p className="text-lg mb-8">
        Page not found.
      </p>

      <Link
        href="/"
        className="border px-4 py-2 rounded"
      >
        Back Home
      </Link>
    </main>
  );
}
