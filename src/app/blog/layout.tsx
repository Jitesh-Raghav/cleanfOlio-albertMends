export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative isolate mx-auto w-full max-w-2xl px-5 pb-28 pt-32 sm:px-6 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-[32rem] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]"
      />
      {children}
    </main>
  );
}
