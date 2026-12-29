"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { GATE_COOKIE, gateToken, passwordMatches, safeNext } from "@/lib/gate";

export async function unlock(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? "/"));
  if (!(await passwordMatches(password))) {
    redirect(`/unlock?error=1&next=${encodeURIComponent(next)}`);
  }
  const jar = await cookies();
  jar.set(GATE_COOKIE, await gateToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect(next);
}
