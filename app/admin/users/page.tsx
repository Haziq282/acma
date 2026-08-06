"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase-client";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { Check, X, MessageCircle, Clock } from "lucide-react";

interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  exam_target: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

const examLabels: Record<string, string> = {
  "cadet-college": "Cadet College",
  mdcat: "MDCAT",
  css: "CSS/PMS",
  issb: "ISSB",
};

export default function AdminUsersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    setProfiles((data as Profile[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchProfiles(); }, [fetchProfiles]);

  const updateStatus = async (id: string, status: "approved" | "rejected") => {
    setUpdating(id);
    const supabase = createClient();
    await supabase.from("profiles").update({ status }).eq("id", id);
    setProfiles((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    setUpdating(null);
  };

  const filtered = profiles.filter((p) => filter === "all" || p.status === filter);
  const pendingCount = profiles.filter((p) => p.status === "pending").length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
            Student Applications
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            {profiles.length} total · {pendingCount} pending approval
          </p>
        </div>
        {pendingCount > 0 && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] bg-amber-500/10 border border-amber-500/20">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-400 font-medium">{pendingCount} awaiting review</span>
          </div>
        )}
      </div>

      <div className="flex gap-2 flex-wrap">
        {(["pending", "approved", "rejected", "all"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-[var(--radius-full)] text-sm font-medium transition-colors capitalize ${
              filter === f
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--color-surface-3)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} variant="rect" height="80px" />)}
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-[var(--color-text-muted)] text-sm">No {filter === "all" ? "" : filter} applications.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((profile) => (
            <div
              key={profile.id}
              className={`bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border p-5 shadow-[var(--shadow-sm)] ${
                profile.status === "rejected" ? "opacity-60 border-[var(--color-border)]" :
                profile.status === "pending" ? "border-amber-500/30" : "border-[var(--color-border)]"
              }`}
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="font-semibold text-[var(--color-text-primary)]">{profile.full_name || "—"}</span>
                    <Badge variant={profile.status === "approved" ? "success" : profile.status === "rejected" ? "error" : "gold"} size="sm" dot>
                      {profile.status}
                    </Badge>
                    {profile.exam_target && (
                      <Badge variant="neutral" size="sm">{examLabels[profile.exam_target] ?? profile.exam_target}</Badge>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)]">
                    <span>{profile.email}</span>
                    {profile.phone && <span>{profile.phone}</span>}
                    <span>{new Date(profile.created_at).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {/* Open WhatsApp group */}
                  <a href="https://chat.whatsapp.com/HYkBmANpvm1BD4awon23Rw" target="_blank" rel="noopener noreferrer">
                    <Button variant="secondary" size="sm" className="gap-1.5">
                      <MessageCircle className="w-3.5 h-3.5" style={{ color: "#25D366" }} />
                      WhatsApp Group
                    </Button>
                  </a>

                  {profile.status !== "approved" && (
                    <Button variant="primary" size="sm" disabled={updating === profile.id} onClick={() => updateStatus(profile.id, "approved")} className="gap-1.5">
                      <Check className="w-3.5 h-3.5" /> Approve
                    </Button>
                  )}

                  {profile.status !== "rejected" && (
                    <Button variant="destructive" size="sm" disabled={updating === profile.id} onClick={() => updateStatus(profile.id, "rejected")} className="gap-1.5">
                      <X className="w-3.5 h-3.5" /> Reject
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
