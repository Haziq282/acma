import { User, Bell, Shield, Palette } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: "var(--font-jakarta)" }}>
          Settings
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mt-1">Manage your account preferences.</p>
      </div>

      {/* Profile */}
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6">
        <div className="flex items-center gap-3 mb-5">
          <User className="w-4 h-4 text-[var(--color-primary-light)]" />
          <h2 className="font-semibold text-[var(--color-text-primary)]">Profile</h2>
        </div>
        <div className="flex flex-col gap-4">
          <Input label="Full Name" placeholder="Your name" defaultValue="" />
          <Input label="Email" type="email" placeholder="you@example.com" defaultValue="" disabled helperText="Email cannot be changed" />
          <Input label="Phone Number" type="tel" placeholder="03001234567" defaultValue="" />
          <Button variant="primary" size="md" className="w-fit">Save Changes</Button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6">
        <div className="flex items-center gap-3 mb-5">
          <Bell className="w-4 h-4 text-[var(--color-primary-light)]" />
          <h2 className="font-semibold text-[var(--color-text-primary)]">Notifications</h2>
        </div>
        <div className="flex flex-col gap-4">
          {["Weekly progress report", "New practice tests available", "Leaderboard updates"].map((item) => (
            <div key={item} className="flex items-center justify-between">
              <span className="text-sm text-[var(--color-text-secondary)]">{item}</span>
              <div className="w-10 h-5 rounded-full bg-[var(--color-primary)] relative cursor-pointer">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6">
        <div className="flex items-center gap-3 mb-5">
          <Shield className="w-4 h-4 text-[var(--color-primary-light)]" />
          <h2 className="font-semibold text-[var(--color-text-primary)]">Security</h2>
        </div>
        <div className="flex flex-col gap-4">
          <Input label="New Password" type="password" placeholder="••••••••" />
          <Input label="Confirm Password" type="password" placeholder="••••••••" />
          <Button variant="secondary" size="md" className="w-fit">Update Password</Button>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-[var(--color-surface-2)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6">
        <div className="flex items-center gap-3 mb-5">
          <Palette className="w-4 h-4 text-[var(--color-primary-light)]" />
          <h2 className="font-semibold text-[var(--color-text-primary)]">Appearance</h2>
        </div>
        <div className="rounded-[var(--radius-md)] border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 p-4 text-center">
          <p className="text-sm text-[var(--color-primary-light)]">Theme customization coming soon</p>
        </div>
      </div>
    </div>
  );
}
