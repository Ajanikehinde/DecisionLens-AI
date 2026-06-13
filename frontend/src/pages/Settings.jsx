import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { User, Bell, Lock, Key } from "lucide-react";

const TABS = [
  { key: "profile", label: "Profile", icon: User },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: Lock },
  { key: "api", label: "API Keys", icon: Key },
];

export default function Settings() {
  const { user } = useAuth();
  const [tab, setTab] = useState("profile");

  return (
    <div className="space-y-6" data-testid="settings-page">
      <div>
        <div className="label-eyebrow">Account</div>
        <h1 className="font-sora text-3xl font-semibold mt-1">Settings</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[200px,1fr] gap-6">
        <div className="space-y-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                data-testid={`settings-tab-${t.key}`}
                className={`sidebar-link w-full ${tab === t.key ? "active" : ""}`}
              >
                <Icon size={14} /> {t.label}
              </button>
            );
          })}
        </div>
        <div className="card p-6">
          {tab === "profile" && (
            <div className="space-y-4" data-testid="settings-profile">
              <h3 className="font-sora text-lg font-semibold">Profile</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Name</label>
                  <input className="input" defaultValue={user?.name || ""} />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Email</label>
                  <input className="input" defaultValue={user?.email || ""} disabled />
                </div>
              </div>
              <button className="btn btn-primary mt-2">Save changes</button>
            </div>
          )}
          {tab === "notifications" && (
            <div className="space-y-3" data-testid="settings-notifications">
              <h3 className="font-sora text-lg font-semibold">Notifications</h3>
              {["Decision deadline reminders", "Weekly digest", "AI recommendation alerts", "Stakeholder mentions"].map(
                (n) => (
                  <label
                    key={n}
                    className="flex items-center justify-between p-3 border border-white/5 rounded-lg"
                  >
                    <span className="text-sm text-slate-300">{n}</span>
                    <input type="checkbox" defaultChecked className="accent-violet-500 h-4 w-4" />
                  </label>
                )
              )}
            </div>
          )}
          {tab === "security" && (
            <div className="space-y-3" data-testid="settings-security">
              <h3 className="font-sora text-lg font-semibold">Security</h3>
              <p className="text-sm text-slate-400">
                Password reset & 2FA controls live here. Coming soon.
              </p>
              <button className="btn btn-secondary">Change password</button>
            </div>
          )}
          {tab === "api" && (
            <div className="space-y-3" data-testid="settings-api">
              <h3 className="font-sora text-lg font-semibold">API Keys</h3>
              <p className="text-sm text-slate-400">
                Issue tokens to programmatically push decisions in from your systems.
              </p>
              <div className="card p-3 font-mono text-xs text-slate-500">sk_live_••••••••••••2026</div>
              <button className="btn btn-secondary">Generate new key</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
