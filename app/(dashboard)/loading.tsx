export default function DashboardLoading() {
    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-pulse">
            {/* Header skeleton */}
            <div className="h-10 w-64 bg-white/5 rounded-xl" />

            {/* Stat cards skeleton */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-28 bg-white/5 rounded-2xl" />
                ))}
            </div>

            {/* Charts skeleton */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 h-72 bg-white/5 rounded-2xl" />
                <div className="h-72 bg-white/5 rounded-2xl" />
            </div>

            {/* Platforms skeleton */}
            <div className="h-36 bg-white/5 rounded-2xl" />
        </div>
    );
}
