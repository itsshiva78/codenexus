import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                "animate-pulse rounded-xl bg-white/5",
                className
            )}
        />
    );
}

export function StatCardSkeleton() {
    return (
        <div className="glass-card p-5 rounded-2xl space-y-3">
            <Skeleton className="w-6 h-6" />
            <Skeleton className="w-16 h-8" />
            <Skeleton className="w-24 h-3" />
        </div>
    );
}

export function PlatformCardSkeleton() {
    return (
        <div className="glass-card p-5 rounded-2xl space-y-4">
            <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-xl" />
                <Skeleton className="w-28 h-4" />
            </div>
            <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                    <Skeleton key={i} className="h-12 rounded-lg" />
                ))}
            </div>
            <Skeleton className="h-8 rounded-xl" />
        </div>
    );
}

export function TopicRowSkeleton() {
    return (
        <div className="glass-card p-4 rounded-xl space-y-2">
            <div className="flex justify-between">
                <Skeleton className="w-24 h-5 rounded-full" />
                <Skeleton className="w-16 h-5 rounded-full" />
            </div>
            <Skeleton className="w-full h-2 rounded-full" />
        </div>
    );
}
