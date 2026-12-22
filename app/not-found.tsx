import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bright min-h-[calc(100svh-4rem)] bg-coral">
    <div className="shell pt-16 sm:pt-24">
      <h1 className="title">This page doesn&apos;t exist</h1>
      <p className="lead">The link may be old, or the address mistyped.</p>
      <Link href="/" className="button mt-8">
        Go to the homepage
      </Link>
    </div>
    </div>
  );
}
