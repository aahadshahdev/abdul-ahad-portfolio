export default function ProjectLoading() {
  return (
    <main className="min-h-screen bg-canvas pt-28 pb-24">
      <div className="mx-auto max-w-7xl animate-pulse px-5 sm:px-8 lg:px-12">
        <div className="h-5 w-48 bg-surface" />
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="h-6 w-36 bg-surface" />
            <div className="h-14 w-3/4 bg-surface" />
            <div className="h-24 w-full bg-surface" />
          </div>
          <div className="h-80 bg-surface lg:col-span-6" />
        </div>
      </div>
    </main>
  );
}
