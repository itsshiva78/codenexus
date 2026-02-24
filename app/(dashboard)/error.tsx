"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function DashboardError({
    error,
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 rounded-2xl text-center max-w-md"
            >
                <AlertTriangle size={40} className="text-orange-400 mx-auto mb-4" />
                <h2 className="text-white font-bold text-xl mb-2">Something went wrong</h2>
                <p className="text-white/50 text-sm mb-6">{error.message ?? "An unexpected error occurred."}</p>
                <button onClick={reset} className="btn-primary flex items-center gap-2 mx-auto">
                    <RefreshCw size={14} /> Try again
                </button>
            </motion.div>
        </div>
    );
}
