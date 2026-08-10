"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase-client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { Upload, Download, Trash2, FileText, X } from "lucide-react";

interface Resource {
  id: string;
  title: string;
  description: string;
  file_name: string;
  file_path: string;
  file_size: number;
  subject: string;
  college: string;
  uploader_name: string;
  uploaded_by: string;
  created_at: string;
}

const SUBJECTS = ["All", "Mathematics", "English", "General Science", "Islamiat", "Pakistan Studies", "Urdu", "IQ & Mental Ability", "General Knowledge", "Past Papers", "Other"];
const COLLEGES = ["General", "CCH", "CCP", "CCR", "CCL", "PMA"];

function formatSize(bytes: number) {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [currentUser, setCurrentUser] = useState<{ id: string; email: string } | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    subject: "",
    college: "General",
  });
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const supabase = createClient();

  const fetchResources = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("resources")
      .select("*")
      .order("created_at", { ascending: false });
    setResources((data as Resource[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchResources();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setCurrentUser({ id: data.user.id, email: data.user.email ?? "" });
    });
  }, [fetchResources]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !currentUser) return;
    setUploading(true);

    const ext = file.name.split(".").pop();
    const path = `${currentUser.id}/${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("resources")
      .upload(path, file);

    if (uploadError) {
      alert("Upload failed: " + uploadError.message);
      setUploading(false);
      return;
    }

    await supabase.from("resources").insert({
      title: form.title,
      description: form.description,
      subject: form.subject,
      college: form.college,
      file_name: file.name,
      file_path: path,
      file_size: file.size,
      file_type: file.type,
      uploaded_by: currentUser.id,
      uploader_name: currentUser.email.split("@")[0],
    });

    setForm({ title: "", description: "", subject: "", college: "General" });
    setFile(null);
    setShowForm(false);
    await fetchResources();
    setUploading(false);
  };

  const handleDownload = async (resource: Resource) => {
    const { data } = await supabase.storage
      .from("resources")
      .createSignedUrl(resource.file_path, 60);
    if (data?.signedUrl) window.open(data.signedUrl, "_blank");
  };

  const handleDelete = async (resource: Resource) => {
    await supabase.storage.from("resources").remove([resource.file_path]);
    await supabase.from("resources").delete().eq("id", resource.id);
    setResources((prev) => prev.filter((r) => r.id !== resource.id));
  };

  const filtered = filter === "All" ? resources : resources.filter((r) => r.subject === filter);
  const isAdmin = currentUser?.email === "67129@cch.edu.pk";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
            Study Resources
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Upload and share past papers, notes, and study material with other students.
          </p>
        </div>
        <Button variant="primary" size="md" onClick={() => setShowForm(!showForm)} className="gap-2">
          <Upload className="w-4 h-4" />
          Upload File
        </Button>
      </div>

      {/* Upload Form */}
      {showForm && (
        <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-primary)]/30 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-[var(--color-text-primary)]">Upload Resource</h2>
            <button onClick={() => setShowForm(false)}><X className="w-4 h-4 text-[var(--color-text-muted)]" /></button>
          </div>
          <form onSubmit={handleUpload} className="flex flex-col gap-4">
            <Input label="Title" placeholder="e.g. CCH 2023 Past Paper - Maths" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[var(--color-text-secondary)]">Subject</label>
                <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required
                  className="w-full px-3 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-3)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                  <option value="">Select subject</option>
                  {SUBJECTS.filter(s => s !== "All").map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-[var(--color-text-secondary)]">College</label>
                <select value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-3)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                  {COLLEGES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* File picker */}
            <div>
              <label className="text-sm font-medium text-[var(--color-text-secondary)] block mb-1.5">File</label>
              <div
                onClick={() => fileRef.current?.click()}
                className="w-full border-2 border-dashed border-[var(--color-border)] hover:border-[var(--color-primary)] rounded-[var(--radius-md)] p-6 text-center cursor-pointer transition-colors"
              >
                {file ? (
                  <div className="flex items-center justify-center gap-2 text-[var(--color-primary-light)]">
                    <FileText className="w-5 h-5" />
                    <span className="text-sm font-medium">{file.name}</span>
                    <span className="text-xs text-[var(--color-text-muted)]">({formatSize(file.size)})</span>
                  </div>
                ) : (
                  <div className="text-[var(--color-text-muted)]">
                    <Upload className="w-6 h-6 mx-auto mb-2" />
                    <p className="text-sm">Click to select file</p>
                    <p className="text-xs mt-1">PDF, DOC, DOCX, PNG, JPG — max 10MB</p>
                  </div>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.ppt,.pptx"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                required
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit" variant="primary" size="md" disabled={uploading}>
                {uploading ? "Uploading…" : "Upload"}
              </Button>
              <Button type="button" variant="ghost" size="md" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {SUBJECTS.map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filter === s ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-surface-3)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"}`}>
            {s}
          </button>
        ))}
      </div>

      {/* Resources list */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} variant="rect" height="80px" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
          <p className="text-4xl mb-3">📂</p>
          <p className="text-[var(--color-text-muted)] text-sm">No resources yet. Be the first to upload!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((r) => (
            <div key={r.id} className="card-hover bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-[var(--color-primary-light)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[var(--color-text-primary)] text-sm truncate">{r.title}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    {r.subject && <Badge variant="primary" size="sm">{r.subject}</Badge>}
                    {r.college && r.college !== "General" && <Badge variant="gold" size="sm">{r.college}</Badge>}
                    <span className="text-xs text-[var(--color-text-muted)]">{formatSize(r.file_size)}</span>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    by {r.uploader_name} · {new Date(r.created_at).toLocaleDateString("en-PK", { day: "numeric", month: "short" })}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => handleDownload(r)} className="p-2 rounded-[var(--radius-sm)] hover:bg-[var(--color-surface-3)] text-[var(--color-primary-light)] transition-colors" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                  {(isAdmin || currentUser?.id === r.uploaded_by) && (
                    <button onClick={() => handleDelete(r)} className="p-2 rounded-[var(--radius-sm)] hover:bg-[var(--color-surface-3)] text-[var(--color-error)] transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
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
