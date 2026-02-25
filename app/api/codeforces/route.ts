import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// Codeforces public API — no auth required
const CF_BASE = "https://codeforces.com/api";
const USER_AGENT =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
        return NextResponse.json({ error: "username is required" }, { status: 400 });
    }

    try {
        // Fetch user info and submissions in parallel
        const [userRes, submissionsRes] = await Promise.all([
            axios.get(`${CF_BASE}/user.info?handles=${username}`, {
                timeout: 10000,
                headers: { "User-Agent": USER_AGENT },
            }),
            axios.get(`${CF_BASE}/user.status?handle=${username}&from=1&count=1000`, {
                timeout: 10000,
                headers: { "User-Agent": USER_AGENT },
            }),
        ]);

        if (userRes.data?.status !== "OK") {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const user = userRes.data.result[0];
        const submissions: Array<{
            verdict: string;
            problem: { contestId?: number; index?: string; rating?: number };
        }> = submissionsRes.data?.result ?? [];

        // Unique solved problems with difficulty breakdown
        const solvedSet = new Set<string>();
        let easySolved = 0;
        let mediumSolved = 0;
        let hardSolved = 0;

        for (const sub of submissions) {
            if (sub.verdict === "OK") {
                const key = `${sub.problem?.contestId ?? "0"}-${sub.problem?.index ?? "?"}`;
                if (!solvedSet.has(key)) {
                    solvedSet.add(key);
                    const rating = sub.problem?.rating ?? 0;
                    if (rating === 0 || rating < 1200) easySolved++;
                    else if (rating < 1900) mediumSolved++;
                    else hardSolved++;
                }
            }
        }

        return NextResponse.json({
            platform: "codeforces",
            username,
            stats: {
                totalSolved: solvedSet.size,
                easySolved,
                mediumSolved,
                hardSolved,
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
