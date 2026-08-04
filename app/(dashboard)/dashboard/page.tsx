import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Button } from "@/components/ui/Button";
import { BookOpen, Target, Clock, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";

const recentTests = [
  { subject: "Biology", score: 78, total: 100, date: "Today" },
  { subject: "Physics", score: 65, total: 100, date: "Yesterday" },
  { subject: "English", score: 88, total: 100, date: "2 days ago" },
];

const subjects = [
  { name: "Biology", progress: 72 },
  { name: "Chemistry", progress: 58 },
  { name: "Physics", progress: 45 },
  { name: "Mathematics", progress: 81 },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1
          className="text-2xl font-bold text-[var(--color-text-primary)]"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          Welcome back 👋
        </h1>
        <p className="text-[var(--color-text-muted)] mt-1 text-sm">
          Here&apos;s your study overview for today.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Tests Taken", value: "24", icon: BookOpen, color: "text-[var(--color-primary)]" },
          { label: "Avg. Score", value: "74%", icon: Target, color: "text-[var(--color-accent)]" },
          { label: "Study Hours", value: "38h", icon: Clock, color: "text-[var(--color-info)]" },
          { label: "Rank", value: "#142", icon: TrendingUp, color: "text-[var(--color-success)]" },
        ].map((stat) => (
          <Card key={stat.label} padding="md">
            <CardContent>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[var(--color-text-muted)]">{stat.label}</p>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <p
                className="text-2xl font-bold text-[var(--color-text-primary)]"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Progress */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Subject Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-5">
              {subjects.map((s) => (
                <Progress
                  key={s.name}
                  label={s.name}
                  value={s.progress}
                  showPercent
                  variant={s.progress >= 75 ? "success" : s.progress >= 50 ? "primary" : "error"}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Tests */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Recent Tests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {recentTests.map((t) => (
                <div key={t.subject} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">{t.subject}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">{t.date}</p>
                  </div>
                  <Badge
                    variant={t.score >= 80 ? "success" : t.score >= 60 ? "gold" : "error"}
                    size="md"
                  >
                    {t.score}/{t.total}
                  </Badge>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-[var(--color-border)]">
              <Link href="/dashboard/practice">
                <Button variant="outline" size="sm" className="w-full gap-2">
                  Start New Practice <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
