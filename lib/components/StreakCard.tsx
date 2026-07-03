import { StreakData } from "@/lib/data";

interface Props {
  streak: StreakData;
}

export function StreakCard({ streak }: Props) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-6">
        <div className="text-center">
          <span className="block text-4xl font-black text-indigo-600">
            {streak.current}
          </span>
          <span className="text-xs uppercase tracking-wider text-neutral-500">
            Current
          </span>
        </div>
        <div className="h-12 w-px bg-neutral-200" />
        <div className="text-center">
          <span className="block text-4xl font-black text-neutral-800">
            {streak.longest}
          </span>
          <span className="text-xs uppercase tracking-wider text-neutral-500">
            Best
          </span>
        </div>
        <div className="h-12 w-px bg-neutral-200" />
        <div className="flex-1">
          <p className="text-xs uppercase tracking-wider text-neutral-500">
            Top genre streaks
          </p>
          <div className="mt-2 space-y-1">
            {streak.genreStreaks.slice(0, 3).map((g) => (
              <div key={g.genre} className="flex items-center justify-between text-sm">
                <span className="text-neutral-700">{g.genre}</span>
                <span className="font-semibold text-indigo-600">
                  {g.days} days
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
