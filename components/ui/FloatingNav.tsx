"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Globe,
    Brain,
    Calendar,
    Settings
} from "lucide-react";

const NAV_ITEMS = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Platforms", href: "/dashboard/platforms", icon: Globe },
    { label: "Topics", href: "/dashboard/topics", icon: Brain },
    { label: "Planner", href: "/dashboard/planner", icon: Calendar },
];

export function FloatingNav() {
    const pathname = usePathname();
    const [hovered, setHovered] = useState<string | null>(null);

    // Only show inside the dashboard, not on the landing page
    if (!pathname.startsWith("/dashboard")) return null;

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4">
            <motion.nav
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="flex items-center gap-1 p-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl"
            >
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onMouseEnter={() => setHovered(item.href)}
                            onMouseLeave={() => setHovered(null)}
                            className="relative px-4 py-2 flex items-center gap-2 group"
                        >
                            {/* Active Indicator Glow */}
                            <AnimatePresence>
                                {(isActive || hovered === item.href) && (
                                    <motion.div
                                        layoutId="nav-bg"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-white/5 rounded-full z-0"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </AnimatePresence>

                            <item.icon
                                size={18}
                                className={`relative z-10 transition-colors duration-300 ${isActive ? "text-orange-400" : "text-white/50 group-hover:text-white"
                                    }`}
                            />
                            <span className={`relative z-10 text-xs font-medium transition-colors duration-300 ${isActive ? "text-white" : "text-white/40 group-hover:text-white"
                                }`}>
                                {item.label}
                            </span>

                            {/* Dot indicator for active */}
                            {isActive && (
                                <motion.div
                                    layoutId="active-dot"
                                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full glow-orange"
                                />
                            )}
                        </Link>
                    );
                })}
            </motion.nav>
        </div>
    );
}
