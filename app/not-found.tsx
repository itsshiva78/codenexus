import { motion } from "framer-motion";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export const metadata = {
    title: "404 - Not Found | CodeNexus",
};

export default function NotFound() {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="text-center">
                <div className="flex justify-center mb-6">
                    <AlertCircle size={64} className="text-orange-400" />
                </div>
                <h1
                    className="text-5xl lg:text-6xl font-black text-white mb-4"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    404
                </h1>
                <p className="text-xl text-white/60 mb-2">Page not found</p>
                <p className="text-white/40 mb-8 max-w-md mx-auto">
                    The page you're looking for doesn't exist. It might have been moved or deleted.
                </p>
                <Link href="/">
                    <button className="btn-primary flex items-center gap-2 mx-auto">
                        <ArrowLeft size={14} /> Back to Home
                    </button>
                </Link>
            </div>
        </div>
    );
}
