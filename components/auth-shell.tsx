interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-16 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-10 shadow-card backdrop-blur">
        <header className="mb-8 space-y-2 text-center">
          <h1 className="text-3xl font-semibold">{title}</h1>
          <p className="text-sm text-slate-300">{subtitle}</p>
        </header>
        <div className="space-y-6">{children}</div>
      </div>
    </main>
  );
}
