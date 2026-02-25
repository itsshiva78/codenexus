"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import { Toaster } from "sonner";

const convex = new ConvexReactClient(
    process.env.NEXT_PUBLIC_CONVEX_URL as string
);

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ClerkProvider>
            <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
                {children}
                <Toaster
                    position="bottom-right"
                    theme="dark"
                    toastOptions={{
                        style: {
                            background: "rgba(15,15,15,0.95)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "#fff",
                            backdropFilter: "blur(12px)",
                        },
                    }}
                />
            </ConvexProviderWithClerk>
        </ClerkProvider>
    );
}
