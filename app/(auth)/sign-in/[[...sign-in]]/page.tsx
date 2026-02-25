import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In — CodeNexus",
    description: "Sign in to your CodeNexus account to access your unified coding dashboard.",
};

export default function SignInPage() {
    return (
        <main className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
            {/* Orange glow backdrop */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
                    style={{
                        background: "radial-gradient(circle, #ff7b00 0%, transparent 70%)",
                    }}
                />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-6">
                {/* Logo */}
                <div className="text-center mb-2">
                    <h1
                        className="text-3xl font-black tracking-wider"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        <span className="text-gradient">Code</span>
                        <span className="text-white">Nexus</span>
                    </h1>
                    <p className="text-white/50 text-sm mt-1">Track. Improve. Dominate.</p>
                </div>

                {/* Clerk SignIn with dark orange theme */}
                <SignIn
                    appearance={{
                        variables: {
                            colorPrimary: "#ff7b00",
                            colorBackground: "#0a0a0a",
                            colorInputBackground: "rgba(255,255,255,0.05)",
                            colorInputText: "#ffffff",
                            colorText: "#ffffff",
                            colorTextSecondary: "rgba(255,255,255,0.5)",
                            borderRadius: "0.75rem",
                            fontFamily: "Roboto, sans-serif",
                        },
                        elements: {
                            card: "bg-transparent border border-white/10 shadow-2xl",
                            headerTitle: "text-white",
                            headerSubtitle: "text-white/50",
                            socialButtonsBlockButton:
                                "border-white/10 bg-white/5 text-white hover:bg-white/10",
                            formFieldInput:
                                "bg-white/5 border-white/10 text-white placeholder-white/30",
                            footerActionLink: "text-orange-400 hover:text-orange-300",
                            formButtonPrimary:
                                "bg-orange-500 hover:bg-orange-600 text-black font-semibold",
                        },
                    }}
                />
            </div>
        </main>
    );
}
