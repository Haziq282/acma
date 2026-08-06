import { Trophy, Medal, TrendingUp } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";

const leaders = [
  { rank: 1, name: "Fatima Khan", score: 9840, tests: 48, exam: "MDCAT", initials: "FK" },
  { rank: 2, name: "Ahmed Raza", score: 9210, tests: 42, exam: "Cadet College", initials: "AR" },
  { rank: 3, name: "Usman Tariq", score: 8975, tests: 39, exam: "CSS", initials: "UT" },
  { rank: 4, name: "Sara Malik", score: 8640, tests: 35, exam: "MDCAT", initials: "SM" },
  { rank: 5, name: "Hassan Ali", score: 8210, tests: 31, exam: "ISSB", initials: "HA" },
  { rank: 6, name: "Ayesha Noor", score: 7980, tests: 29, exam: "Cadet College", initials: "AN" },
  { rank: 7, name: "Bilal Ahmed", score: 7650, tests: 27, exam: "CSS", initials: "BA" },
];

const rankColors: Record<number, string> = {
  1: "text-amber-400",
  2: "text-slate-400",
  3: "text-amber-700",
};

export default function LeaderboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
          Leaderboard
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Top performing students across Pakistan.</p>
      </div>

      {/* Top 3 */}
      <div className="grid grid-cols-3 gap-4">
        {leaders.slice(0, 3).map((l) => (
          <div key={l.rank} className={`bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border p-5 text-center ${l.rank === 1 ? "border-amber-500/30" : "border-[var(--color-border)]"}`}>
            <div className="flex justify-center mb-3">
              {l.rank === 1 ? <Trophy className="w-6 h-6 text-amber-400" /> : <Medal className={`w-6 h-6 ${rankColors[l.rank]}`} />}
            </div>
            <Avatar fallback={l.initials} size="lg" className="mx-auto mb-3" />
            <p className="font-semibold text-[var(--color-text-primary)] text-sm">{l.name}</p>
            <p className="text-xs text-[var(--color-text-muted)] mb-2">{l.exam}</p>
            <p className="text-lg font-bold text-[var(--color-primary-light)]">{l.score.toLocaleString()}</p>
            <p className="text-xs text-[var(--color-text-muted)]">pts</p>
          </div>
        ))}
      </div>

      {/* Full list */}
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--color-border)] flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[var(--color-primary-light)]" />
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">All Rankings</span>
        </div>
        <div className="divide-y divide-[var(--color-border)]">
          {leaders.map((l) => (
            <div key={l.rank} className="px-5 py-4 flex items-center gap-4">
              <span className={`w-6 text-sm font-bold ${rankColors[l.rank] ?? "text-[var(--color-text-muted)]"}`}>#{l.rank}</span>
              <Avatar fallback={l.initials} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--color-text-primary)]">{l.name}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{l.tests} tests completed</p>
              </div>
              <Badge variant="neutral" size="sm">{l.exam}</Badge>
              <span className="font-bold text-[var(--color-primary-light)] text-sm">{l.score.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-5 text-center">
        <p className="text-sm text-[var(--color-primary-light)] font-medium">Live leaderboard coming soon</p>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">Rankings will update in real time based on your practice scores.</p>
      </div>
    </div>
  );
}
