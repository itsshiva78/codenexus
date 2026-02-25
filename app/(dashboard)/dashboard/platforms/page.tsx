"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { PlatformCardSkeleton } from "@/components/ui/Skeleton";
import { Globe, RefreshCw, Trash2, Plus, Check, Loader2, ExternalLink, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

const PLATFORMS = [
    { id: "leetcode", label: "LeetCode", color: "#FFA116", url: "https://leetcode.com/u/" },
    { id: "gfg", label: "GeeksForGeeks", color: "#2F8D46", url: "https://www.geeksforgeeks.org/user/" },
    { id: "codeforces", label: "Codeforces", color: "#318CE7", url: "https://codeforces.com/profile/" },
    { id: "codechef", label: "CodeChef", color: "#b45309", url: "https://www.codechef.com/users/" },
] as const;

type PlatformId = (typeof PLATFORMS)[number]["id"];

export default function PlatformsPage() {
    const profiles = useQuery(api.platforms.getPlatformProfiles);
    const saveUsername = useMutation(api.platforms.savePlatformUsername);
    const removeProfile = useMutation(api.platforms.removePlatformProfile);
    const syncData = useAction(api.platforms.syncPlatformData);

    const [inputs, setInputs] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState<string | null>(null);
    const [syncing, setSyncing] = useState<string | null>(null);
    const [removing, setRemoving] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const connectedMap = new Map(profiles?.map((p) => [p.platform, p]) ?? []);

    const handleSave = async (platformId: PlatformId) => {
        const username = inputs[platformId]?.trim();
        if (!username) return;
        setSaving(platformId);
        try {
            await saveUsername({ platform: platformId, username });
            setInputs((prev) => ({ ...prev, [platformId]: "" }));
            setSuccess(platformId);
            setTimeout(() => setSuccess(null), 2000);
            toast.success(`${platformId} connected!`, { description: `@${username} saved successfully.` });
        } catch {
            toast.error("Failed to save username", { description: "Please try again." });
        } finally {
            setSaving(null);
        }
    };

    const handleSync = async (platformId: PlatformId, username: string) => {
        setSyncing(platformId);
        toast.loading(`Syncing ${platformId}…`, { id: `sync-${platformId}` });
        try {
            await syncData({ platform: platformId, username });
            toast.success(`${platformId} synced!`, { id: `sync-${platformId}`, description: "Stats updated." });
        } catch {
            toast.error(`Sync failed`, { id: `sync-${platformId}`, description: "Could not fetch stats. Try again." });
        } finally {
            setSyncing(null);
        }
    };

    const handleRemove = async (platformId: PlatformId) => {
        setRemoving(platformId);
        try {
            await removeProfile({ platform: platformId });
            toast.success(`${platformId} disconnected.`);
        } catch {
            toast.error("Failed to remove platform.");
        } finally {
            setRemoving(null);
        }
    };

    if (profiles === undefined) {
        return (
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <div className="h-7 w-32 bg-white/5 animate-pulse rounded-lg" />
                    <div className="h-4 w-56 bg-white/5 animate-pulse rounded mt-2" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    {[0, 1, 2, 3].map(i => <PlatformCardSkeleton key={i} />)}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-orbitron)" }}>
                    Platforms
                </h1>
                <p className="text-white/50 text-sm mt-1">
                    Connect your coding profiles to unify your stats.
                </p>
            </div>

            {/* Platform Cards */}
            <motion.div
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0 },
                    show: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 }
                    }
                }}
                className="grid md:grid-cols-2 gap-4"
            >
                {PLATFORMS.map((platform, i) => {
                    const connected = connectedMap.get(platform.id);
                    const isSaving = saving === platform.id;
                    const isSyncing = syncing === platform.id;
                    const isRemoving = removing === platform.id;
                    const isSuccess = success === platform.id;

                    return (
                        <motion.div
                            key={platform.id}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                show: { opacity: 1, y: 0 }
                            }}
                        >
                            <SpotlightCard
                                spotlightColor={`${platform.color}15`}
                                className="rounded-2xl h-full"
                            >
                                <div
                                    className="glass-card p-5 rounded-2xl h-full transition-colors duration-300 relative overflow-hidden preserve-3d"
                                    style={{ borderColor: connected ? `${platform.color}30` : undefined }}
                                >
                                    {/* Parallax Icon */}
                                    <div
                                        className="absolute -right-4 -bottom-4 opacity-[0.03] text-white rotate-12 pointer-events-none"
                                        style={{ transform: "translateZ(20px)" }}
                                    >
                                        <Globe size={100} />
                                    </div>

                                    <div className="relative z-10">
                                        {/* Platform header */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
                                                    style={{ background: `${platform.color}15`, color: platform.color }}
                                                >
                                                    {platform.label[0]}
                                                </div>
                                                <div>
                                                    <p className="text-white font-semibold">{platform.label}</p>
                                                    {connected && (
                                                        connected.syncStatus === "failed" ? (
                                                            <div className="flex items-center gap-1 text-xs text-amber-400">
                                                                <AlertTriangle size={10} /> Sync failed
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center gap-1 text-xs text-green-400">
                                                                <Check size={10} /> Connected
                                                            </div>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                            {connected && (
                                                <a
                                                    href={`${platform.url}${connected.username}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-white/30 hover:text-white/60 transition-colors"
                                                >
                                                    <ExternalLink size={14} />
                                                </a>
                                            )}
                                        </div>

                                        {/* Connected view */}
                                        {connected ? (
                                            <div>
                                                {/* Stats grid */}
                                                <div className="grid grid-cols-3 gap-2 mb-3">
                                                    <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                                                        <p className="text-white font-black text-lg">
                                                            <RollingNumber value={connected.stats.totalSolved} />
                                                        </p>
                                                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Solved</p>
                                                    </div>
                                                    {connected.stats.rating !== undefined && (
                                                        <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                                                            <p className="text-white font-black text-lg">
                                                                <RollingNumber value={connected.stats.rating} />
                                                            </p>
                                                            <p className="text-white/40 text-[10px] uppercase tracking-wider">Rating</p>
                                                        </div>
                                                    )}
                                                    {(connected.stats.streak !== undefined || connected.stats.ranking !== undefined) && (
                                                        <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                                                            <p className="text-white font-black text-lg">
                                                                <RollingNumber value={connected.stats.streak ?? connected.stats.ranking ?? 0} />
                                                            </p>
                                                            <p className="text-white/40 text-[10px] uppercase tracking-wider">
                                                                {connected.stats.streak !== undefined ? "Streak" : "Rank"}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Difficulty Breakdown & Rank Label */}
                                                <div className="flex items-center justify-between mb-4 bg-white/[0.02] p-2 rounded-xl border border-white/5">
                                                    <div className="flex gap-3 text-[10px] font-bold">
                                                        <span className="text-green-400">E: {connected.stats.easySolved ?? 0}</span>
                                                        <span className="text-yellow-400">M: {connected.stats.mediumSolved ?? 0}</span>
                                                        <span className="text-red-400">H: {connected.stats.hardSolved ?? 0}</span>
                                                    </div>
                                                    {connected.stats.rank && (
                                                        <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/70 capitalize">
                                                            {connected.stats.rank}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Username */}
                                                <p className="text-white/40 text-xs mb-3">
                                                    @{connected.username} · Synced {mounted ? new Date(connected.lastSynced).toLocaleDateString() : "---"}
                                                </p>

                                                {/* Actions */}
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleSync(platform.id, connected.username)}
                                                        disabled={isSyncing}
                                                        className="btn-secondary flex items-center gap-1.5 text-xs py-1.5 px-3 rounded-lg flex-1 justify-center"
                                                    >
                                                        <RefreshCw size={12} className={isSyncing ? "animate-spin" : ""} />
                                                        {isSyncing ? "Syncing…" : "Sync"}
                                                    </button>
                                                    <button
                                                        onClick={() => handleRemove(platform.id)}
                                                        disabled={isRemoving}
                                                        className="text-red-400/60 hover:text-red-400 transition-colors p-2 rounded-lg"
                                                        style={{ background: "rgba(239,68,68,0.08)" }}
                                                    >
                                                        {isRemoving ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            /* Connect form */
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    placeholder={`Enter ${platform.label} username`}
                                                    value={inputs[platform.id] ?? ""}
                                                    onChange={(e) => setInputs((prev) => ({ ...prev, [platform.id]: e.target.value }))}
                                                    onKeyDown={(e) => e.key === "Enter" && handleSave(platform.id)}
                                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-orange-500/50"
                                                />
                                                <button
                                                    onClick={() => handleSave(platform.id)}
                                                    disabled={!inputs[platform.id]?.trim() || isSaving}
                                                    className="btn-primary text-xs px-4 rounded-xl flex items-center gap-1.5"
                                                >
                                                    {isSaving ? <Loader2 size={12} className="animate-spin" /> :
                                                        isSuccess ? <Check size={12} /> : <Plus size={12} />}
                                                    {isSaving ? "" : isSuccess ? "Saved!" : "Add"}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Summary */}
            {profiles && profiles.length > 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-card p-4 rounded-2xl flex items-center gap-3"
                >
                    <Globe size={18} className="text-orange-400 flex-shrink-0" />
                    <p className="text-white/60 text-sm">
                        <span className="text-white font-semibold">{profiles.length}</span> platform{profiles.length > 1 ? "s" : ""} connected ·{" "}
                        <span className="text-white font-semibold">
                            {profiles.reduce((sum, p) => sum + p.stats.totalSolved, 0)}
                        </span>{" "}
                        total problems solved
                    </p>
                </motion.div>
            )}
        </div>
    );
}
