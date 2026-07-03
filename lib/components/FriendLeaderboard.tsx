import { LeaderboardEntry } from "@/lib/data";

interface Props {
  friends: LeaderboardEntry[];
}

export function FriendLeaderboard({ friends }: Props) {
  return (
    <div className="divide-y divide-neutral-100 rounded-lg border border-neutral-200 bg-white shadow-sm">
      {friends.map((friend, idx) => (
        <div
          key={friend.name}
          className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-neutral-50"
        >
          <span className="min-w-[1.5rem] text-right text-sm font-bold text-neutral-400">
            {idx + 1}
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            {friend.avatar}
          </div>
          <span className="flex-1 text-sm font-medium text-neutral-800">
            {friend.name}
          </span>
          <span className="text-sm font-semibold text-indigo-600">
            {friend.weeklyArtists}{" "}
            <span className="text-xs font-normal text-neutral-400">artists</span>
          </span>
        </div>
      ))}
    </div>
  );
}
