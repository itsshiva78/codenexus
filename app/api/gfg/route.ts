import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// GFG uses heavy client-side rendering, so Cheerio won't work reliably.
// The unofficial REST wrapper is the most stable method for now.
const GFG_BASE = "https://geeks-for-geeks-api.vercel.app";
const USER_AGENT =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
        return NextResponse.json({ error: "username is required" }, { status: 400 });
    }

    try {
        const { data } = await axios.get(`${GFG_BASE}/${username}`, {
            timeout: 10000,
            headers: { "User-Agent": USER_AGENT },
        });

        if (data.error) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const info = data.info ?? {};
        const solvedStats = data.solvedStats ?? {};

        const easySolved =
            (solvedStats.school?.count ?? 0) +
            (solvedStats.basic?.count ?? 0) +
            (solvedStats.easy?.count ?? 0);
        const mediumSolved = solvedStats.medium?.count ?? 0;
        const hardSolved = solvedStats.hard?.count ?? 0;
        const totalSolved = easySolved + mediumSolved + hardSolved;

        return NextResponse.json({
            platform: "gfg",
            username,
            stats: {
                totalSolved,
                easySolved,
                mediumSolved,
                hardSolved,
                score: info.codingScore ?? 0,
                streak: info.currentStreak ?? 0,
            },
        });
    } catch (err) {
        console.error("[GFG API]", err);
        return NextResponse.json({ error: "Failed to fetch GFG stats" }, { status: 502 });
    }
}
