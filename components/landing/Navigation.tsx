"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
} from "@clerk/nextjs";
import { Menu, X, Code2, LayoutDashboard } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Topics", href: "#topics" },
    { label: "Leaderboard", href: "#leaderboard" },
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setIsOpen(false);
        const id = href.replace("#", "");
        setActiveSection(id);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            {/* Desktop Nav */}
            <motion.nav
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4"
            >
                <div
                    className={`glass-card rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 ${scrolled ? "border-white/20 shadow-lg shadow-black/50" : ""
                        }`}
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <Code2 size={20} className="text-orange-400" />
                        <span
                            className="text-lg font-black tracking-wider"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            <span className="text-gradient">Code</span>
                            <span className="text-white">Nexus</span>
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => handleNavClick(link.href)}
                                className={`text-sm font-medium transition-colors relative ${activeSection === link.href.replace("#", "")
                                        ? "text-orange-400"
                                        : "text-white/60 hover:text-white"
                                    }`}
                            >
                                {link.label}
                                {activeSection === link.href.replace("#", "") && (
                                    <motion.span
                                        layoutId="active-dot"
                                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-orange-400"
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        <SignedOut>
                            <SignInButton mode="redirect">
                                <button className="text-sm text-white/70 hover:text-white transition-colors font-medium">
                                    Sign In
                                </button>
                            </SignInButton>
                            <SignUpButton mode="redirect">
                                <button className="btn-primary text-sm px-4 py-2 rounded-full">
                                    Get Started
                                </button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            <Link
                                href="/dashboard"
                                className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                            >
                                <LayoutDashboard size={16} />
                                Dashboard
                            </Link>
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox: "w-8 h-8 ring-2 ring-orange-400/50",
                                    },
                                }}
                            />
                        </SignedIn>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden text-white/70 hover:text-white transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed top-20 left-4 right-4 z-40 glass-card rounded-2xl p-6 flex flex-col gap-4"
                    >
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => handleNavClick(link.href)}
                                className="text-left text-white/80 hover:text-white hover:text-orange-400 transition-colors font-medium py-1"
                            >
                                {link.label}
                            </button>
                        ))}
                        <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
                            <SignedOut>
                                <SignInButton mode="redirect">
                                    <button className="btn-secondary text-sm w-full text-center rounded-lg py-2">
                                        Sign In
                                    </button>
                                </SignInButton>
                                <SignUpButton mode="redirect">
                                    <button className="btn-primary text-sm w-full text-center rounded-lg py-2">
                                        Get Started
                                    </button>
                                </SignUpButton>
                            </SignedOut>
                            <SignedIn>
                                <Link
                                    href="/dashboard"
                                    onClick={() => setIsOpen(false)}
                                    className="btn-secondary text-sm text-center rounded-lg py-2"
                                >
                                    Dashboard
                                </Link>
                                <div className="flex justify-center">
                                    <UserButton />
                                </div>
                            </SignedIn>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
