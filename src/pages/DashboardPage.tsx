import { useMe } from "../hooks/useAuth.js";
import { useAuthStore } from "../store/authStore.js";

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const { data, isLoading } = useMe();

  const profile = data ?? user;

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-slate-100 mb-1">
          Hey, {profile?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-slate-500 text-sm">Here's your account overview.</p>
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <span className="w-4 h-4 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          Loading profile…
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          <InfoCard label="Full name" value={profile?.name ?? "—"} />
          <InfoCard label="Email" value={profile?.email ?? "—"} mono />
          <InfoCard label="Role" value={profile?.role ?? "—"} mono accent />
          <InfoCard label="User ID" value={profile?.id ?? "—"} mono small />
        </div>
      )}
    </div>
  );
}

function InfoCard({
  label,
  value,
  mono = false,
  accent = false,
  small = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
  accent?: boolean;
  small?: boolean;
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <p className="text-xs text-slate-500 uppercase tracking-wide mb-1.5">
        {label}
      </p>
      <p
        className={`
          ${mono ? "font-mono" : ""}
          ${accent ? "text-brand-400" : "text-slate-100"}
          ${small ? "text-xs break-all" : "text-sm"}
        `}
      >
        {value}
      </p>
    </div>
  );
}
