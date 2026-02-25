"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useVelocity, useSpring, useTransform, useMotionValue } from "framer-motion";
import { UserButton } from "@clerk/nextjs";
import {
    LayoutDashboard,
    Globe,
    Brain,
    CalendarCheck,
    Trophy,
    Settings,
    Code2,
    Menu,
    X,
    ChevronRight,
} from "lucide-react";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { AuthSync } from "@/components/auth/AuthSync";
import { Scene3D } from "@/components/ui/Scene3D";

const navItems = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Platforms", href: "/dashboard/platforms", icon: Globe },
    { label: "Topics", href: "/dashboard/topics", icon: Brain },
    { label: "Planner", href: "/dashboard/planner", icon: CalendarCheck },
    { label: "Leaderboard", href: "/dashboard/leaderboard", icon: Trophy },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();

    const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
        <div className={`flex flex-col h-full ${mobile ? "p-6" : "py-6 px-4"}`}>
            {/* Logo */}
            <Link
                href="/"
                className="flex items-center gap-2 mb-8 px-2"
                onClick={() => setSidebarOpen(false)}
            >
                <Code2 size={20} className="text-orange-400" />
                <span
                    className="text-lg font-black tracking-wider"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    <span className="text-gradient">Code</span>
                    <span className="text-white">Nexus</span>
                </span>
            </Link>

            {/* Nav */}
            <nav className="flex-1 space-y-1">
                {navItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setSidebarOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative"
                            style={{
                                background: active ? "rgba(255,123,0,0.15)" : "transparent",
                                color: active ? "#ff7b00" : "rgba(255,255,255,0.5)",
                            }}
                        >
                            {active && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute inset-0 rounded-xl"
                                    style={{ background: "rgba(255,123,0,0.1)", border: "1px solid rgba(255,123,0,0.2)" }}
                                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                />
                            )}
                            <item.icon size={18} className="relative z-10 flex-shrink-0" />
                            <span className="relative z-10 flex-1">{item.label}</span>
                            {active && <ChevronRight size={14} className="relative z-10 opacity-60" />}
                        </Link>
                    );
                })}
            </nav>

            {/* User section */}
            <div className="mt-auto pt-4 border-t border-white/5">
                <div className="flex items-center gap-3 px-2 py-2">
                    <UserButton
                        appearance={{
                            elements: { avatarBox: "w-8 h-8 ring-2 ring-orange-400/30" },
                        }}
                    />
                    <div className="min-w-0">
                        <p className="text-white/80 text-sm font-medium truncate">My Account</p>
                        <p className="text-white/40 text-xs">Manage profile</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        stiffness: 100,
        damping: 30
    });

    // Skew based on scroll speed
    const skewX = useTransform(smoothVelocity, [-2000, 2000], [-2, 2]);
    const rotateY = useTransform(smoothVelocity, [-2000, 2000], [1, -1]);

    // Mouse tracking for subtle stage tilt
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);
    const springMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const springMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    const stageRotateY = useTransform(springMouseX, [0, 1], [-2, 2]);
    const stageRotateX = useTransform(springMouseY, [0, 1], [2, -2]);

    const handleMouseMove = (e: React.MouseEvent) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        mouseX.set(x);
        mouseY.set(y);
    };

    return (
        <div
            className="min-h-screen bg-black flex perspective-2000 overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* 3D Atmosphere */}
            <Scene3D />

            {/* Identity Sync */}
            <AuthSync />

            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col w-56 flex-shrink-0 border-r border-white/5 bg-[#050505]">
                <Sidebar />
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                        />
                        <motion.aside
                            initial={{ x: -240 }}
                            animate={{ x: 0 }}
                            exit={{ x: -240 }}
                            transition={{ type: "spring", stiffness: 400, damping: 35 }}
                            className="fixed left-0 top-0 bottom-0 w-56 bg-[#050505] border-r border-white/5 z-50 lg:hidden"
                        >
                            <button
                                onClick={() => setSidebarOpen(false)}
                                className="absolute top-4 right-4 text-white/40 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                            <Sidebar mobile />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-14 border-b border-white/5 flex items-center gap-4 px-4 lg:px-6 flex-shrink-0">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden text-white/50 hover:text-white transition-colors"
                    >
                        <Menu size={20} />
                    </button>
                    <div className="flex-1" />
                    <div className="flex items-center gap-2 text-sm text-white/40">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Live
                    </div>
                </header>

                {/* Page with Lateral 3D Logic */}
                <motion.main
                    className="flex-1 overflow-y-auto p-4 lg:p-6 preserve-3d"
                    style={{
                        skewX,
                        rotateY: stageRotateY,
                        rotateX: stageRotateX,
                        transformStyle: "preserve-3d",
                    }}
                >
                    <div className="max-w-7xl mx-auto h-full">
                        {children}
                    </div>
                </motion.main>

                {/* Premium Floating Nav */}
                <FloatingNav />
            </div>
        </div>
    );
}
