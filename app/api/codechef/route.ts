import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// CodeChef unofficial API
const CODECHEF_BASE = "https://codechef-api.vercel.app/handle";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
        return NextResponse.json({ error: "username is required" }, { status: 400 });
    }

    try {
        const { data } = await axios.get(`${CODECHEF_BASE}/${username}`, { timeout: 10000 });

        if (!data.success) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({
            platform: "codechef",
            username,
            stats: {
                totalSolved: data.totalSolved ?? 0,
                rating: data.currentRating ?? 0,
                highestRating: data.highestRating ?? 0,
                stars: data.stars ?? "1★",
                globalRank: data.globalRank ?? 0,
                countryRank: data.countryRank ?? 0,
            },
        });
    } catch (err) {
        console.error("[CodeChef API]", err);
        return NextResponse.json({ error: "Failed to fetch CodeChef stats" }, { status: 502 });
    }
}
