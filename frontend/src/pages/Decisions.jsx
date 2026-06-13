import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Filter, Plus, Search, ArrowUpRight } from "lucide-react";
import api from "@/lib/api";

const CATS = ["business_strategy", "hiring", "investment", "operations", "marketing", "technology"];
const STATUSES = ["draft", "active", "review", "complete"];
const RISKS = ["low", "medium", "high", "critical"];

function StatusPill({ status }) {
  const cls = `pill pill-${status}`;
  return <span className={cls}>{status}</span>;
}
function RiskPill({ risk }) {
  const cls = `pill pill-${risk}`;
  return <span className={cls}>{risk}</span>;
}

export default function Decisions() {
  const [items, setItems] = useState(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [risk, setRisk] = useState("");
  const [category, setCategory] = useState("");

  async function load() {
    const params = {};
    if (status) params.status = status;
    if (risk) params.risk = risk;
    if (category) params.category = category;
    if (q) params.q = q;
    const r = await api.get("/decisions", { params });
    setItems(r.data);
  }

  useEffect(() => {
    load();
  }, [status, risk, category]);

  async function onDelete(id) {
    if (!window.confirm("Delete this decision?")) return;
    await api.delete(`/decisions/${id}`);
    load();
  }

  const filtered = useMemo(() => {
    if (!items) return [];
    if (!q) return items;
    return items.filter((d) => d.title.toLowerCase().includes(q.toLowerCase()));
  }, [items, q]);

  return (
    <div className="space-y-6" data-testid="decisions-page">
      <div className="flex items-end justify-between">
        <div>
          <div className="label-eyebrow">Records</div>
          <h1 className="font-sora text-3xl font-semibold mt-1">Decisions</h1>
        </div>
        <Link to="/decisions/new" className="btn btn-primary" data-testid="new-decision-cta">
          <Plus size={14} /> New Decision
        </Link>
      </div>

      <div className="card p-4 flex flex-wrap items-center gap-3" data-testid="decisions-filters">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            data-testid="decisions-search"
            className="input pl-9"
            placeholder="Search by title…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <Filter size={14} className="text-slate-500" />
        <select
          data-testid="filter-status"
          className="input !w-auto !py-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All status</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          data-testid="filter-risk"
          className="input !w-auto !py-2"
          value={risk}
          onChange={(e) => setRisk(e.target.value)}
        >
          <option value="">All risk</option>
          {RISKS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          data-testid="filter-category"
          className="input !w-auto !py-2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {CATS.map((c) => (
            <option key={c} value={c}>{c.replace("_", " ")}</option>
          ))}
        </select>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="label-eyebrow text-left px-5 py-3">Title</th>
              <th className="label-eyebrow text-left px-5 py-3">Category</th>
              <th className="label-eyebrow text-left px-5 py-3">Status</th>
              <th className="label-eyebrow text-left px-5 py-3">Risk</th>
              <th className="label-eyebrow text-right px-5 py-3">Confidence</th>
              <th className="label-eyebrow text-right px-5 py-3">Created</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {!items && (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-slate-500">Loading…</td>
              </tr>
            )}
            {items && filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-slate-500" data-testid="no-decisions">
                  No decisions yet.
                </td>
              </tr>
            )}
            {filtered.map((d) => (
              <tr
                key={d.id}
                className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                data-testid={`decision-row-${d.id}`}
              >
                <td className="px-5 py-3 text-slate-200 max-w-xs truncate">
                  <Link
                    to={`/decisions/${d.id}`}
                    className="hover:text-violet-300 inline-flex items-center gap-1"
                    data-testid={`open-${d.id}`}
                  >
                    {d.title}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100" />
                  </Link>
                </td>
                <td className="px-5 py-3 text-slate-400 text-xs uppercase tracking-wider font-mono">
                  {d.category.replace("_", " ")}
                </td>
                <td className="px-5 py-3"><StatusPill status={d.status} /></td>
                <td className="px-5 py-3"><RiskPill risk={d.risk} /></td>
                <td className="px-5 py-3 text-right font-mono">
                  <span className={d.confidence >= 85 ? "text-emerald-400" : d.confidence >= 70 ? "text-amber-400" : "text-rose-400"}>
                    {d.confidence}%
                  </span>
                </td>
                <td className="px-5 py-3 text-right text-xs text-slate-500 font-mono">
                  {d.created_at?.slice(0, 10)}
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    onClick={() => onDelete(d.id)}
                    className="btn btn-ghost !p-1.5 hover:text-rose-400"
                    data-testid={`delete-${d.id}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
