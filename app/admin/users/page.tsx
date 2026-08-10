"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase-client";

interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  exam_target: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

const COLLEGE_LABELS: Record<string, string> = {
  cch: "CCH", ccp: "CCP", ccr: "CCR", ccl: "CCL", pma: "PMA", other: "Other",
};

export default function AdminUsersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    setProfiles((data as Profile[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const update = async (id: string, status: "approved" | "rejected") => {
    setUpdating(id);
    const supabase = createClient();
    await supabase.from("profiles").update({ status }).eq("id", id);
    setProfiles((prev) => prev.map((p) => p.id === id ? { ...p, status } : p));
    setUpdating(null);
  };

  const pending = profiles.filter((p) => p.status === "pending");
  const approved = profiles.filter((p) => p.status === "approved");
  const rejected = profiles.filter((p) => p.status === "rejected");

  return (
    <div>
      <h1 className="text-3xl font-black text-white mb-1 tracking-tight">MANAGE STUDENTS</h1>
      <p className="text-white/50 mb-8 text-sm">Approve or revoke student access below.</p>

      {loading ? (
        <p className="text-white/40 text-sm">Loading...</p>
      ) : (
        <div className="flex flex-col gap-8">
          {/* Pending */}
          {pending.length > 0 && (
            <div>
              <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">
                Pending Approval ({pending.length})
              </h2>
              <div className="flex flex-col gap-3">
                {pending.map((p) => (
                  <div key={p.id} className="bg-[#161b22] rounded-2xl border border-amber-500/20 p-5">
                    <p className="font-bold text-white text-lg mb-1">{p.full_name || "—"}</p>
                    <div className="flex flex-col gap-1 mb-4 text-sm text-white/50">
                      <span>✉️ {p.email}</span>
                      {p.phone && <span>📱 {p.phone}</span>}
                      {p.exam_target && <span>🎯 Target: {COLLEGE_LABELS[p.exam_target] ?? p.exam_target}</span>}
                      <span>🕐 {new Date(p.created_at).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}</span>
                    </div>
                    <div className="flex gap-3 flex-wrap">
                      <a href="https://chat.whatsapp.com/HYkBmANpvm1BD4awon23Rw" target="_blank" rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl text-sm font-bold bg-[#25D366] text-white hover:opacity-90 transition-opacity">
                        📲 Check WhatsApp Group
                      </a>
                      <button
                        disabled={updating === p.id}
                        onClick={() => update(p.id, "approved")}
                        className="px-4 py-2 rounded-xl text-sm font-bold bg-green-500 text-white hover:bg-green-600 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        ✅ Approve
                      </button>
                      <button
                        disabled={updating === p.id}
                        onClick={() => update(p.id, "rejected")}
                        className="px-4 py-2 rounded-xl text-sm font-bold bg-red-600/80 text-white hover:bg-red-600 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        ✖ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pending.length === 0 && (
            <div className="bg-[#161b22] rounded-2xl border border-white/10 p-6 text-center">
              <p className="text-4xl mb-2">✅</p>
              <p className="text-white/50 text-sm">No pending approvals</p>
            </div>
          )}

          {/* Approved */}
          {approved.length > 0 && (
            <div>
              <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">
                Approved Students ({approved.length})
              </h2>
              <div className="flex flex-col gap-3">
                {approved.map((p) => (
                  <div key={p.id} className="bg-[#161b22] rounded-2xl border border-white/10 p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-white">{p.full_name || "—"}</p>
                      <p className="text-sm text-white/50">✉️ {p.email}</p>
                      <p className="text-xs text-green-400 mt-1">✅ Active</p>
                    </div>
                    <button
                      disabled={updating === p.id}
                      onClick={() => update(p.id, "rejected")}
                      className="px-4 py-2 rounded-xl text-sm font-bold bg-red-600/20 text-red-400 border border-red-600/30 hover:bg-red-600/30 transition-colors disabled:opacity-50 shrink-0"
                    >
                      🚫 Revoke
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rejected */}
          {rejected.length > 0 && (
            <div>
              <h2 className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-3">
                Rejected ({rejected.length})
              </h2>
              <div className="flex flex-col gap-3">
                {rejected.map((p) => (
                  <div key={p.id} className="bg-[#161b22] rounded-2xl border border-white/10 p-5 flex items-center justify-between gap-4 opacity-60">
                    <div>
                      <p className="font-bold text-white">{p.full_name || "—"}</p>
                      <p className="text-sm text-white/50">✉️ {p.email}</p>
                      <p className="text-xs text-red-400 mt-1">✖ Rejected</p>
                    </div>
                    <button
                      disabled={updating === p.id}
                      onClick={() => update(p.id, "approved")}
                      className="px-4 py-2 rounded-xl text-sm font-bold bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-colors disabled:opacity-50 shrink-0"
                    >
                      ✅ Re-approve
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
