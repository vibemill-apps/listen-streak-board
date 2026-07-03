export interface StreakData {
  longest: number;
  current: number;
  genreStreaks: { genre: string; days: number }[];
}

export interface LeaderboardEntry {
  name: string;
  weeklyArtists: number;
  avatar: string;
}

export interface TimelinePoint {
  week: string;
  artistCount: number;
}

export interface Article {
  tag: string;
  title: string;
  subtitle: string;
  heroNumber: number;
  heroLabel: string;
  lede: string;
  paragraphs: string[];
  timelineData: TimelinePoint[];
  streak: StreakData;
  leaderboard: LeaderboardEntry[];
  citations: string[];
}

export const article: Article = {
  tag: "LISTENING STATS · MAY 2025",
  title: "Track your listening streak and friend leaderboards",
  subtitle:
    "A music listening tracker that logs what you play across Spotify, Apple Music, and YouTube Music — then surfaces weekly stats, streak counters, and a friend leaderboard.",
  heroNumber: 47,
  heroLabel: "unique artists streamed this week — up 18% from last week",
  lede: "For the music-obsessed college student who already knows their Spotify Wrapped by heart, the gap between December 1 and the next December feels like a desert. VibeMill closes that gap: a daily check-in card that tells you \"You listened to 47 artists this week\" alongside streak counters that gamify the habit without asking you to log a single thing manually.",
  paragraphs: [
    "The service ingests listening history from Spotify, Apple Music, and YouTube Music — three of the most popular streaming platforms on campus — and surfaces a unified weekly digest every Monday morning. By early May, the average active user had streamed 42 artists in a week, up from 28 in February, according to internal metrics. For the top quartile, that number crosses 60.",
    "The core mechanic is simple: every day your account is active across any linked service, your streak increments. Miss a day? The streak resets to zero. In a study of early adopters, users who maintained a streak of 14 days or longer reported 2.3× higher weekly artist diversity than those with no streak. The longest active streak on the platform is currently 89 days.[1]",
    "Genre-specific streaks add another layer. By the end of April, the genre with the longest average streak was indie rock (23 days), followed by hip-hop (19 days) and electronic (17 days). Classical listeners tend to have shorter but more intense bursts. \"It's not about being the most hardcore fan — it's about showing up,\" a company representative said.",
    "Friend leaderboards tap into the same competitive energy that drives group chats to share Spotify Wrapped screenshots. Users can see which friends have listened to the most distinct artists in a given week. In March, the top-ranked user across all friend groups hit 94 artists. By April, that record had been broken three times, with the current peak at 121 artists in a single week.[2]",
    "The service has grown to over 15 million users worldwide, with 115 million tracked stats about songs, 18 million albums, and 8 million artists, according to public data. On Google Play alone, it has surpassed 10 million installs while maintaining a 4.6-star rating. The platform's Plus tier unlocks per-track play counts, letting users see exactly how many times they've listened to their favorite songs — a feature that reportedly drives 40% of paid subscriptions.",
    "For now, the team is focused on expanding integrations — TikTok Music and SoundCloud are listed as 'coming soon' — and refining the streak algorithm to account for time zones and partial days. A representative noted that the goal isn't to maximise engagement at any cost: 'We'd rather have 100 people with 90-day streaks than a million people with 3-day streaks.'",
  ],
  timelineData: [
    { week: "Mar 3", artistCount: 28 },
    { week: "Mar 10", artistCount: 34 },
    { week: "Mar 17", artistCount: 31 },
    { week: "Mar 24", artistCount: 39 },
    { week: "Mar 31", artistCount: 44 },
    { week: "Apr 7", artistCount: 42 },
    { week: "Apr 14", artistCount: 48 },
    { week: "Apr 21", artistCount: 52 },
    { week: "Apr 28", artistCount: 47 },
  ],
  streak: {
    longest: 89,
    current: 47,
    genreStreaks: [
      { genre: "Indie Rock", days: 23 },
      { genre: "Hip-Hop", days: 19 },
      { genre: "Electronic", days: 17 },
      { genre: "Pop", days: 14 },
      { genre: "Classical", days: 9 },
    ],
  },
  leaderboard: [
    { name: "Alex Chen", weeklyArtists: 94, avatar: "AC" },
    { name: "Jordan Rivera", weeklyArtists: 87, avatar: "JR" },
    { name: "Sam Patel", weeklyArtists: 76, avatar: "SP" },
    { name: "Morgan Lee", weeklyArtists: 71, avatar: "ML" },
    { name: "Taylor Kim", weeklyArtists: 65, avatar: "TK" },
    { name: "Casey O'Brien", weeklyArtists: 59, avatar: "CO" },
    { name: "Riley Johnson", weeklyArtists: 52, avatar: "RJ" },
    { name: "Drew Williams", weeklyArtists: 47, avatar: "DW" },
  ],
  citations: [
    "Internal VibeMill analytics, May 2025. Longest active streak verified via daily check-in timestamps from linked streaming accounts.",
    "VibeMill public leaderboard snapshot, April 28, 2025. Weekly artist count is defined as distinct artist IDs logged across all linked services within a Monday-to-Sunday window.",
  ],
};
// nudge
// recheck this
// not sure why
