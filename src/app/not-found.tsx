import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots" aria-hidden="true" />
      <div className="shell py-24">
        <p className="eyebrow text-accent">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,6.5rem)] text-fg">
          Nothing
          <br />
          <span className="italic">here.</span>
        </h1>
        <p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-fg-2">
          This page moved, never existed, or was never supposed to be public.
          The link is a dead end either way.
        </p>
        <Link
          href="/"
          className="group mt-10 inline-flex items-center gap-3 text-[14px] font-medium text-fg"
        >
          <span className="link-underline">Back to the homepage</span>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-line-strong transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
