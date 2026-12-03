export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md animate-pulse flex-col gap-6 px-5 py-8">
      <div className="h-8 w-40 rounded-lg bg-muted" />
      <div className="h-24 w-full rounded-2xl bg-muted" />
      <div className="h-52 w-full rounded-2xl bg-muted" />
      <div className="mt-auto h-16 w-full rounded-t-2xl bg-muted" />
    </main>
  );
}
