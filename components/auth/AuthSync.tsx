"use client";

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useEffect, useRef } from "react";
import { useUser } from "@clerk/nextjs";

/**
 * AuthSync Component
 * Handles the synchronization of Clerk user identity to the Convex "users" table.
 * Place this in a layout that covers all authenticated dashboard routes.
 */
export function AuthSync() {
    const { user, isLoaded } = useUser();
    const createOrGetUser = useMutation(api.users.createOrGetUser);
    const syncStarted = useRef(false);

    useEffect(() => {
        // Only run once when user is loaded and if sync hasn't started in this session/mount
        if (isLoaded && user && !syncStarted.current) {
            syncStarted.current = true;

            console.log("[AuthSync] Synchronizing user identity with Convex...");

            createOrGetUser()
                .then(() => {
                    console.log("[AuthSync] User identity synchronized successfully.");
                })
                .catch((error) => {
                    console.error("[AuthSync] Failed to synchronize user identity:", error);
                    syncStarted.current = false; // Allow retry on next mount or update if needed
                });
        }
    }, [isLoaded, user, createOrGetUser]);

    return null; // This component doesn't render any UI
}
