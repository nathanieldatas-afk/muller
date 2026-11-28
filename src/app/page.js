export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-100 via-background to-background px-6 py-24 text-center dark:from-purple-950/40 dark:via-background dark:to-background">
      <div className="max-w-2xl space-y-6">
        <h1 className="font-sans text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
          Welcome to My Website,{" "}
          <span className="bg-gradient-to-r from-purple-600 to-indigo-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-300">
            Nathanielmuller
          </span>
        </h1>

        <p className="mx-auto max-w-lg font-sans text-lg leading-relaxed text-muted sm:text-xl">
          This is my first edit in Next.js.
        </p>
      </div>
    </main>
  );
}