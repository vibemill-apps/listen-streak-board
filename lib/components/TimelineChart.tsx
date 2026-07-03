import { TimelinePoint } from "@/lib/data";

interface Props {
  data: TimelinePoint[];
}

export function TimelineChart({ data }: Props) {
  const maxVal = Math.max(...data.map((d) => d.artistCount));
  return (
    <div className="overflow-x-auto">
      <div className="flex items-end gap-3" style={{ minWidth: data.length * 48 }}>
        {data.map((point) => {
          const heightPercent = (point.artistCount / maxVal) * 100;
          return (
            <div key={point.week} className="flex flex-1 flex-col items-center">
              <span className="mb-1 text-xs font-semibold text-indigo-600">
                {point.artistCount}
              </span>
              <div
                className="w-full rounded-t-sm bg-gradient-to-t from-indigo-400 to-indigo-500 transition-all hover:from-indigo-500 hover:to-indigo-600"
                style={{ height: `${Math.max(heightPercent, 4)}%` }}
              />
              <span className="mt-2 text-[10px] text-neutral-500">
                {point.week}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
