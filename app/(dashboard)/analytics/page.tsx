import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";

const subjectData = [
  { name: "Biology", attempted: 340, correct: 265, percent: 78 },
  { name: "Chemistry", attempted: 210, correct: 140, percent: 67 },
  { name: "Physics", attempted: 180, correct: 99, percent: 55 },
  { name: "Mathematics", attempted: 150, correct: 127, percent: 85 },
  { name: "English", attempted: 120, correct: 105, percent: 88 },
];

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1
          className="text-2xl font-bold text-[var(--color-text-primary)]"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          Analytics
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">
          Your performance breakdown by subject.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Questions", value: "1,000" },
          { label: "Correct Answers", value: "736" },
          { label: "Overall Accuracy", value: "73.6%" },
          { label: "Tests Completed", value: "24" },
        ].map((s) => (
          <Card key={s.label} padding="md">
            <CardContent>
              <p className="text-xs text-[var(--color-text-muted)] mb-2">{s.label}</p>
              <p
                className="text-xl font-bold text-[var(--color-text-primary)]"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {s.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Subject breakdown */}
      <Card padding="lg">
        <CardHeader>
          <CardTitle>Subject Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col divide-y divide-[var(--color-border)]">
            {subjectData.map((s) => (
              <div key={s.name} className="py-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">{s.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[var(--color-text-muted)]">
                      {s.correct}/{s.attempted} correct
                    </span>
                    <Badge
                      variant={s.percent >= 80 ? "success" : s.percent >= 60 ? "gold" : "error"}
                      size="sm"
                    >
                      {s.percent}%
                    </Badge>
                  </div>
                </div>
                <Progress
                  value={s.percent}
                  variant={s.percent >= 80 ? "success" : s.percent >= 60 ? "primary" : "error"}
                  size="sm"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
