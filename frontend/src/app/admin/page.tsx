"use client";

import { useEffect, useMemo, useState } from "react";
import { adminLogin, fetchHistory, fetchProfile, fetchStats, fetchUsers } from "@/lib/api";
import { formatWhen, money } from "@/lib/format";
import { OCEAN_OPTIONS, type AppUser, type HistoryItem } from "@/lib/types";

const TOKEN_KEY = "house-admin-token";
type Tab = "history" | "users" | "profile";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("history");
  const [search, setSearch] = useState("");
  const [ocean, setOcean] = useState("ALL");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [users, setUsers] = useState<AppUser[]>([]);
  const [profile, setProfile] = useState<{
    name: string;
    email: string;
    role: string;
    note?: string;
  } | null>(null);
  const [stats, setStats] = useState<{
    total: number;
    averagePrice: number;
    minPrice: number;
    maxPrice: number;
  } | null>(null);

  async function hydrate(nextToken: string, nextPage = 1, nextSearch = search, nextOcean = ocean) {
    const [history, summary, userRows, me] = await Promise.all([
      fetchHistory(nextToken, { page: nextPage, search: nextSearch, ocean: nextOcean }),
      fetchStats(nextToken),
      fetchUsers(nextToken),
      fetchProfile(nextToken),
    ]);
    setItems(history.items);
    setPages(history.pages);
    setPage(history.page);
    setTotal(history.total);
    setStats(summary);
    setUsers(userRows);
    setProfile(me);
  }

  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (!saved) return;
    hydrate(saved)
      .then(() => setToken(saved))
      .catch(() => localStorage.removeItem(TOKEN_KEY));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onLogin(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const result = await adminLogin(email, password);
      localStorage.setItem(TOKEN_KEY, result.token);
      setToken(result.token);
      setProfile(result.profile);
      await hydrate(result.token, 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    }
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken("");
    setPassword("");
  }

  const csv = useMemo(() => {
    const header = ["createdAt", "userName", "userEmail", "ocean_proximity", "predictedPrice", "category"];
    const lines = items.map((row) =>
      [
        row.createdAt,
        row.userName ?? "",
        row.userEmail ?? "",
        row.ocean_proximity,
        row.predictedPrice,
        row.category,
      ].join(","),
    );
    return [header.join(","), ...lines].join("\n");
  }, [items]);

  function downloadCsv() {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "prediction-history.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!token) {
    return (
      <form
        onSubmit={onLogin}
        className="mx-auto my-12 w-full max-w-md rounded-3xl bg-card p-8 shadow-[0_18px_50px_rgba(18,36,31,0.08)] ring-1 ring-line"
      >
        <h1 className="font-[family-name:var(--font-display)] text-3xl">Admin login</h1>
        <p className="mt-2 text-sm text-ink/60">
          There is no admin registration. Use email <code>admin</code> and password <code>admin</code>.
        </p>
        <label className="mt-6 block text-sm">
          Email
          <input
            type="text"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin"
            className="mt-1.5 w-full rounded-xl border border-ink/15 px-3.5 py-2.5"
          />
        </label>
        <label className="mt-4 block text-sm">
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="admin"
            className="mt-1.5 w-full rounded-xl border border-ink/15 px-3.5 py-2.5"
          />
        </label>
        {error ? <p className="mt-3 text-sm text-rose-700">{error}</p> : null}
        <button type="submit" className="mt-5 w-full rounded-2xl bg-ink py-3 text-paper">
          Sign in
        </button>
      </form>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-copper">Administrator</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl">Dashboard</h1>
        </div>
        <button type="button" onClick={logout} className="rounded-full border border-ink/15 px-4 py-2 text-sm">
          Log out
        </button>
      </header>

      <nav className="flex flex-wrap gap-2">
        {(
          [
            ["history", "History"],
            ["users", "Users"],
            ["profile", "Profile"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2 text-sm ${
              tab === id ? "bg-ink text-paper" : "bg-card text-ink/70"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {tab === "history" ? (
        <section className="space-y-6">
          {stats ? (
            <div className="grid gap-4 sm:grid-cols-4">
              <Stat label="Total scored" value={String(stats.total)} />
              <Stat label="Average estimate" value={money(stats.averagePrice || 0)} />
              <Stat label="Lowest" value={money(stats.minPrice || 0)} />
              <Stat label="Highest" value={money(stats.maxPrice || 0)} />
            </div>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email, or ocean band"
              className="min-w-56 flex-1 rounded-xl border border-ink/15 bg-card px-3.5 py-2.5"
            />
            <select
              value={ocean}
              onChange={(event) => setOcean(event.target.value)}
              className="rounded-xl border border-ink/15 bg-card px-3 py-2.5"
            >
              <option value="ALL">All ocean bands</option>
              {OCEAN_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="rounded-xl bg-ink px-4 py-2.5 text-paper"
              onClick={() => hydrate(token, 1, search, ocean)}
            >
              Filter
            </button>
            <button type="button" onClick={downloadCsv} className="rounded-full bg-forest px-4 py-2 text-sm text-white">
              Export CSV
            </button>
          </div>
          <div className="overflow-x-auto rounded-2xl bg-card shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-ink text-paper">
                <tr>
                  <th className="px-4 py-3">When</th>
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Ocean</th>
                  <th className="px-4 py-3">Estimate</th>
                  <th className="px-4 py-3">Band</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-ink/50">
                      No submissions yet.
                    </td>
                  </tr>
                ) : (
                  items.map((row) => (
                    <tr key={row._id} className="border-t border-ink/5">
                      <td className="px-4 py-3">{formatWhen(row.createdAt)}</td>
                      <td className="px-4 py-3">
                        <div>{row.userName || "—"}</div>
                        <div className="text-xs text-ink/50">{row.userEmail}</div>
                      </td>
                      <td className="px-4 py-3">{row.ocean_proximity}</td>
                      <td className="px-4 py-3 font-medium">{money(row.predictedPrice)}</td>
                      <td className="px-4 py-3">{row.category}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between text-sm">
            <p>
              {total} saved prediction{total === 1 ? "" : "s"}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                className="rounded-full border px-3 py-1 disabled:opacity-40"
                onClick={() => hydrate(token, page - 1)}
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= pages}
                className="rounded-full border px-3 py-1 disabled:opacity-40"
                onClick={() => hydrate(token, page + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {tab === "users" ? (
        <section className="overflow-x-auto rounded-2xl bg-card shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-ink text-paper">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Predictions</th>
                <th className="px-4 py-3">Last estimate</th>
                <th className="px-4 py-3">Last seen</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-ink/50">
                    No users yet. A row appears here after someone submits a prediction.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id} className="border-t border-ink/5">
                    <td className="px-4 py-3">{user.name}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">{user.predictionCount}</td>
                    <td className="px-4 py-3">
                      {user.lastPredictedPrice ? money(user.lastPredictedPrice) : "—"}
                    </td>
                    <td className="px-4 py-3">
                      {user.lastPredictedAt ? formatWhen(user.lastPredictedAt) : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      ) : null}

      {tab === "profile" && profile ? (
        <section className="max-w-lg rounded-3xl bg-card p-8 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-copper">Signed in as</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl">{profile.name}</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div>
              <dt className="text-ink/50">Email</dt>
              <dd>{profile.email}</dd>
            </div>
            <div>
              <dt className="text-ink/50">Role</dt>
              <dd className="capitalize">{profile.role}</dd>
            </div>
          </dl>
          {profile.note ? <p className="mt-6 text-sm text-ink/60">{profile.note}</p> : null}
        </section>
      ) : null}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-card px-4 py-4 shadow-sm">
      <p className="text-xs uppercase tracking-[0.16em] text-ink/45">{label}</p>
      <p className="mt-1 font-[family-name:var(--font-display)] text-2xl">{value}</p>
    </div>
  );
}
