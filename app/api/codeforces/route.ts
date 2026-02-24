import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// Codeforces public API — no auth required
const CF_BASE = "https://codeforces.com/api";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
        return NextResponse.json({ error: "username is required" }, { status: 400 });
    }

    try {
        // Fetch user info and submissions in parallel
        const [userRes, submissionsRes] = await Promise.all([
            axios.get(`${CF_BASE}/user.info?handles=${username}`, { timeout: 10000 }),
            axios.get(`${CF_BASE}/user.status?handle=${username}&from=1&count=500`, { timeout: 10000 }),
        ]);

        if (userRes.data?.status !== "OK") {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const user = userRes.data.result[0];
        const submissions: Array<{ verdict: string; problem: { rating?: number } }> =
            submissionsRes.data?.result ?? [];

        // Count unique accepted problems
        const solvedSet = new Set<string>();
        for (const sub of submissions) {
            if (sub.verdict === "OK") {
                solvedSet.add(`${sub.problem?.rating ?? "unrated"}`);
            }
        }

        return NextResponse.json({
            platform: "codeforces",
            username,
            stats: {
                totalSolved: solvedSet.size,
                rating: user.rating ?? 0,
                maxRating: user.maxRating ?? 0,
                rank: user.rank ?? "unrated",
            },
        });
    } catch (err) {
        console.error("[Codeforces API]", err);
        return NextResponse.json({ error: "Failed to fetch Codeforces stats" }, { status: 502 });
    }
}
