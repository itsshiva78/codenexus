import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

// Clerk webhook handler — syncs user events to Convex
http.route({
    path: "/clerk-webhook",
    method: "POST",
    handler: httpAction(async (ctx, request) => {
        const svixId = request.headers.get("svix-id");
        const svixTimestamp = request.headers.get("svix-timestamp");
        const svixSignature = request.headers.get("svix-signature");

        if (!svixId || !svixTimestamp || !svixSignature) {
            return new Response("Missing svix headers", { status: 400 });
        }

        const payload = await request.json();
        const { type, data } = payload;

        try {
            if (type === "user.created" || type === "user.updated") {
                const clerkId = data.id as string;
                const name = `${data.first_name ?? ""} ${data.last_name ?? ""}`.trim() || "Anonymous";
                const email = (data.email_addresses?.[0]?.email_address as string) ?? "";
                const imageUrl = (data.image_url as string) ?? undefined;

                // upsertUserFromWebhook handles both create and update internally
                await ctx.runMutation(api.users.upsertUserFromWebhook, {
                    clerkId,
                    name,
                    email,
                    imageUrl,
                });
            }

            if (type === "user.deleted") {
                const clerkId = data.id as string;
                await ctx.runMutation(api.users.deleteUserByClerkId, { clerkId });
            }
        } catch (err) {
            console.error("Webhook processing error:", err);
            return new Response("Webhook error", { status: 500 });
        }

        return new Response(null, { status: 200 });
    }),
});

export default http;
