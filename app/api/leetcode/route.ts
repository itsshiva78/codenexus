import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// LeetCode GraphQL endpoint
const LEETCODE_GQL = "https://leetcode.com/graphql";

const USER_STATS_QUERY = `
  query getUserProfile($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
        reputation
        starRating
        userAvatar
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      userCalendar {
        streak
        totalActiveDays
      }
    }
  }
`;

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) {
        return NextResponse.json({ error: "username is required" }, { status: 400 });
    }

    try {
        const { data } = await axios.post(
            LEETCODE_GQL,
            { query: USER_STATS_QUERY, variables: { username } },
            {
                headers: {
                    "Content-Type": "application/json",
                    Referer: "https://leetcode.com",
                },
                timeout: 10000,
            }
        );

        const matched = data?.data?.matchedUser;
        if (!matched) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const acStats = matched.submitStatsGlobal?.acSubmissionNum ?? [];
        const totalSolved = acStats.find((s: { difficulty: string; count: number }) => s.difficulty === "All")?.count ?? 0;
        const easySolved = acStats.find((s: { difficulty: string; count: number }) => s.difficulty === "Easy")?.count ?? 0;
        const mediumSolved = acStats.find((s: { difficulty: string; count: number }) => s.difficulty === "Medium")?.count ?? 0;
        const hardSolved = acStats.find((s: { difficulty: string; count: number }) => s.difficulty === "Hard")?.count ?? 0;

        return NextResponse.json({
            platform: "leetcode",
            username,
            stats: {
                totalSolved,
                easySolved,
                mediumSolved,
                hardSolved,
                streak: matched.userCalendar?.streak ?? 0,
                ranking: matched.profile?.ranking ?? 0,
            },
        });
    } catch (err) {
        console.error("[LeetCode API]", err);
        return NextResponse.json({ error: "Failed to fetch LeetCode stats" }, { status: 502 });
    }
}
