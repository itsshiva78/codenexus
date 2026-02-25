"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code2, Github, Twitter, Linkedin, Heart } from "lucide-react";
import { SignedIn, SignedOut } from "@clerk/nextjs";

const footerLinks = {
    Product: [
        { label: "Dashboard", href: "/dashboard", auth: true },
        { label: "Leaderboard", href: "#leaderboard", auth: false },
        { label: "Features", href: "#features", auth: false },
    ],
    Platforms: [
        { label: "LeetCode", href: "https://leetcode.com" },
        { label: "Codeforces", href: "https://codeforces.com" },
        { label: "GeeksForGeeks", href: "https://geeksforgeeks.org" },
        { label: "CodeChef", href: "https://codechef.com" },
    ],
    Legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/5 pt-16 pb-8 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Code2 size={20} className="text-orange-400" />
                            <span
                                className="text-xl font-black tracking-wider"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                <span className="text-gradient">Code</span>
                                <span className="text-white">Nexus</span>
                            </span>
                        </Link>
                        <p className="text-white/40 text-sm leading-relaxed mb-5">
                            Your unified competitive programming dashboard. Track every platform,
                            conquer every topic.
                        </p>
                        <div className="flex gap-3">
                            {[Github, Twitter, Linkedin].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    href="#"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    className="w-9 h-9 glass-card rounded-lg flex items-center justify-center text-white/40 hover:text-orange-400 transition-colors"
                                >
                                    <Icon size={16} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([section, links]) => (
                        <div key={section}>
                            <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">
                                {section}
                            </h4>
                            <ul className="space-y-2">
                                {links.map((link) => {
                                    if ("auth" in link && link.auth) {
                                        return (
                                            <li key={link.label}>
                                                <SignedIn>
                                                    <Link href="/dashboard" className="text-white/40 hover:text-orange-400 text-sm transition-colors">
                                                        {link.label}
                                                    </Link>
                                                </SignedIn>
                                                <SignedOut>
                                                    <Link href="/sign-in" className="text-white/40 hover:text-orange-400 text-sm transition-colors">
                                                        {link.label}
                                                    </Link>
                                                </SignedOut>
                                            </li>
                                        );
                                    }
                                    return (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="text-white/40 hover:text-orange-400 text-sm transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white/30 text-sm flex items-center gap-1">
                        Built with <Heart size={12} className="text-orange-400 mx-0.5" /> by Shiva • 2025
                    </p>
                    <p className="text-white/20 text-xs">
                        CodeNexus is not affiliated with LeetCode, Codeforces, GFG, or CodeChef.
                    </p>
                </div>
            </div>
        </footer>
    );
}
