import type { Metadata } from "next";
import { unlock } from "./actions";
import { safeNext } from "@/lib/gate";

export const instant = false;

export const metadata: Metadata = {
  title: "Unlock the proposal",
  robots: { index: false, follow: false },
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const failed = params.error === "1";

  return (
    <main className="gate">
      <div className="gate-card">
        <p className="eyebrow">
          <span className="sq" aria-hidden="true" />
          Dreamstate
        </p>
        <h1>The proposal is confidential.</h1>
        <p className="deck">Enter the password to open the pages and the PDFs.</p>
        <form action={unlock}>
          <input type="hidden" name="next" value={next} />
          <label>
            Password
            <input type="password" name="password" autoComplete="current-password" required />
          </label>
          {failed ? <p className="error">That password did not match.</p> : null}
          <button type="submit">Open</button>
        </form>
      </div>
    </main>
  );
}
