import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import * as cheerio from "cheerio";

const USER_AGENT =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";

// ─── Primary: unofficial wrapper ─────────────────────────────────────
const CODECHEF_API = "https://codechef-api.vercel.app/handle";

async function fetchViaWrapper(username: string) {
    const { data } = await axios.get(`${CODECHEF_API}/${username}`, {
        timeout: 10000,
        headers: { "User-Agent": USER_AGENT },
    });
    if (!data.success) return null;

    return {
        totalSolved: data.totalSolved ?? 0,
        rating: data.currentRating ?? 0,
        highestRating: data.highestRating ?? 0,
        stars: data.stars ?? "1★",
        globalRank: data.globalRank ?? 0,
        countryRank: data.countryRank ?? 0,
    };
}

// ─── Fallback: direct Cheerio scraper (CodeChef is SSR) ──────────────
async function scrapeCodeChef(username: string) {
    const url = `https://www.codechef.com/users/${username}`;
    const { data: html } = await axios.get(url, {
        timeout: 10000,
        headers: { "User-Agent": USER_AGENT },
    });

    const $ = cheerio.load(html);

    // Rating
    const ratingText = $(".rating-number").first().text().trim();
    const rating = parseInt(ratingText, 10) || 0;

    // Stars
    const stars = $(".rating-star").text().trim() || "1★";

    // Total solved: look for "Problems Solved" section
    let totalSolved = 0;
    $("h3, h5").each((_, el) => {
        const text = $(el).text().toLowerCase();
        if (text.includes("total problems solved")) {
            const match = text.match(/(\d+)/);
            if (match) totalSolved = parseInt(match[1], 10);
        }
    });

    // Fallback: count from the problem sections
    if (totalSolved === 0) {
        const sectionText = $("section.problems-solved").text();
        const match = sectionText.match(/Total Problems Solved\s*:\s*(\d+)/i);
        if (match) totalSolved = parseInt(match[1], 10);
    }

    return {
        totalSolved,
        rating,
        stars,
    };
}

// ─── Route Handler ───────────────────────────────────────────────────
export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
        return NextResponse.json({ error: "username is required" }, { status: 400 });
    }

    try {
        // Try the unofficial wrapper first
        const wrapperResult = await fetchViaWrapper(username).catch(() => null);
        if (wrapperResult) {
            return NextResponse.json({
                platform: "codechef",
                username,
                source: "unofficial-api",
                stats: wrapperResult,
            });
        }

        // Fallback to direct scraping
        const scraped = await scrapeCodeChef(username).catch(() => null);
        if (scraped && (scraped.totalSolved > 0 || scraped.rating > 0)) {
            return NextResponse.json({
                platform: "codechef",
                username,
                source: "scraper",
                stats: scraped,
            });
        }

        return NextResponse.json({ error: "User not found or profile is private" }, { status: 404 });
    } catch (err) {
        console.error("[CodeChef API]", err);
        return NextResponse.json({ error: "Failed to fetch CodeChef stats" }, { status: 502 });
    }
}
