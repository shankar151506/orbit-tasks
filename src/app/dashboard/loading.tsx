export default function DashboardLoading() {
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-orbit-cyan border-t-transparent" />
        <p className="mt-4 text-sm text-slate-500">Loading mission control…</p>
      </div>
    </div>
  );
}
