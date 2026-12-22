import Link from "next/link";

export default function NotFound() {
  return (
    <div className="cel-coral rays bright [--at:80%_100%] min-h-[calc(100svh-4rem)]">
    <div className="shell pt-16 sm:pt-24">
      <h1 className="title-card text-5xl sm:text-7xl">This page doesn&apos;t exist</h1>
      <p className="lead">The link may be old, or the address mistyped.</p>
      <Link href="/" className="ink-button mt-8 bg-black text-white">
        Go to the homepage
      </Link>
    </div>
    </div>
  );
}
