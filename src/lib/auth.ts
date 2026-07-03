import { cookies } from "next/headers";
import { verifyToken } from "./jwt";

export function getUserId() {
  const token = cookies().get("token")?.value;

  if (!token) return null;

  try {
    const payload = verifyToken(token) as any;
    return payload.userId;
  } catch {
    return null;
  }
}
