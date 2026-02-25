"use client";

import { motion } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import { UserButton } from "@clerk/nextjs";
import { Settings, Bell, Palette, Shield, Info } from "lucide-react";
import { useState } from "react";

const Section = ({
    icon: Icon,
    title,
    children,
}: {
    icon: React.ElementType;
    title: string;
    children: React.ReactNode;
}) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5 rounded-2xl space-y-4"
    >
        <h2 className="text-white font-bold flex items-center gap-2 text-sm">
            <Icon size={16} className="text-orange-400" />
            {title}
        </h2>
        {children}
    </motion.div>
);

const Toggle = ({
    label,
    sublabel,
    defaultOn = false,
}: {
    label: string;
    sublabel?: string;
    defaultOn?: boolean;
}) => {
    const [on, setOn] = useState(defaultOn);
    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="text-white/80 text-sm">{label}</p>
                {sublabel && <p className="text-white/40 text-xs">{sublabel}</p>}
            </div>
            <button
                onClick={() => setOn((v) => !v)}
                className="relative w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0"
                style={{
                    background: on ? "rgba(255,123,0,0.8)" : "rgba(255,255,255,0.1)",
                    border: on ? "1px solid rgba(255,123,0,0.5)" : "1px solid rgba(255,255,255,0.1)",
                }}
            >
                <motion.div
                    animate={{ x: on ? 22 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
                />
            </button>
        </div>
    );
};

export default function SettingsPage() {
    const { user } = useUser();

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h1
                    className="text-2xl font-black text-white"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    Settings
                </h1>
                <p className="text-white/50 text-sm mt-1">
                    Manage your account and preferences.
                </p>
            </div>

            {/* Profile */}
            <Section icon={Settings} title="Profile">
                <div className="flex items-center gap-4">
                    <UserButton
                        appearance={{
                            elements: { avatarBox: "w-14 h-14 ring-2 ring-orange-400/30" },
                        }}
                    />
                    <div>
                        <p className="text-white font-semibold">
                            {user?.fullName ?? "Your Name"}
                        </p>
                        <p className="text-white/50 text-sm">
                            {user?.primaryEmailAddress?.emailAddress ?? ""}
                        </p>
                        <p className="text-white/30 text-xs mt-1">
                            Click the avatar to edit your profile via Clerk
                        </p>
                    </div>
                </div>
            </Section>

            {/* Notifications */}
            <Section icon={Bell} title="Notifications">
                <Toggle
                    label="Daily planner reminder"
                    sublabel="Get reminded to complete today's plan"
                    defaultOn={true}
                />
                <div className="border-t border-white/5" />
                <Toggle
                    label="Weekly progress summary"
                    sublabel="Email digest every Sunday"
                    defaultOn={false}
                />
                <div className="border-t border-white/5" />
                <Toggle
                    label="Streak at-risk alert"
                    sublabel="Notify when your streak may break"
                    defaultOn={true}
                />
            </Section>

            {/* Appearance */}
            <Section icon={Palette} title="Appearance">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-white/80 text-sm">Theme</p>
                        <p className="text-white/40 text-xs">CodeNexus dark theme</p>
                    </div>
                    <div
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-orange-400"
                        style={{ background: "rgba(255,123,0,0.12)", border: "1px solid rgba(255,123,0,0.2)" }}
                    >
                        Dark (default)
                    </div>
                </div>
                <div className="border-t border-white/5" />
                <Toggle
                    label="Reduced motion"
                    sublabel="Disable animations for accessibility"
                    defaultOn={false}
                />
            </Section>

            {/* Privacy */}
            <Section icon={Shield} title="Privacy & Data">
                <Toggle
                    label="Public profile"
                    sublabel="Appear on the leaderboard"
                    defaultOn={true}
                />
                <div className="border-t border-white/5" />
                <Toggle
                    label="Share progress anonymously"
                    sublabel="Help improve platform recommendations"
                    defaultOn={true}
                />
            </Section>

            {/* Danger zone */}
            <Section icon={Info} title="Danger Zone">
                <p className="text-white/40 text-sm">
                    Deleting your account will remove all your data permanently. This action cannot be undone.
                </p>
                <button
                    className="text-red-400 text-sm font-semibold px-4 py-2 rounded-xl transition-colors hover:bg-red-500/10"
                    style={{ border: "1px solid rgba(239,68,68,0.2)" }}
                    onClick={() => alert("Contact support to delete your account.")}
                >
                    Delete Account
                </button>
            </Section>
        </div>
    );
}
