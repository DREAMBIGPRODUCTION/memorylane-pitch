import Link from "next/link";

export default function NotFound() {
  return (
    <main className="chapter">
      <div className="chapter-inner">
        <p className="eyebrow">
          <span>404</span>
          <span className="acc">Missing page</span>
        </p>
        <h1>That page is not in the proposal.</h1>
        <p className="deck">
          <Link className="text-link" href="/">
            Back to the proposal.
          </Link>
        </p>
      </div>
    </main>
  );
}
