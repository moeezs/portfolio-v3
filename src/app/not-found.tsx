import Link from "next/link";

/* 404 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center py-10 md:py-12 md:text-[114%]">
      <main className="w-full max-w-lg px-8 mx-auto md:max-w-xl md:px-10">
        <p className="text-xs text-muted font-medium">404</p>
        <h1 className="text-xl font-medium text-foreground mt-1">nothing here</h1>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/not-found.webp" alt="" className="mt-6 w-full max-w-60 rounded-sm" />
        <p className="text-xs text-subtle mt-2">thanks for coming</p>

        <Link
          href="/"
          className="relative inline-block mt-6 text-xs text-muted hover:text-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-current after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
        >
          ← back home
        </Link>
      </main>
    </div>
  );
}
