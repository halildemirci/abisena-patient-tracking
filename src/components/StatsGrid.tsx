import { FileText, ShieldCheck, CalendarClock } from "lucide-react";

interface StatsGridProps {
  stats: {
    total: number;
    insured: number;
    followUp: number;
  };
  t: Record<string, string>;
}

function StatsGrid({ stats, t }: StatsGridProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <article className="relative overflow-hidden rounded-[22px] border border-cyan-100 bg-gradient-to-br from-cyan-50 to-sky-100 p-6 shadow-[0_18px_45px_rgba(13,76,102,0.08)]">
        <div className="absolute bottom-[-20px] right-[-20px] h-[90px] w-[90px] rounded-full bg-cyan-600/15" />
        <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-600">
          <FileText size={16} /> {t.totalPatients}
        </span>
        <strong className="mt-2 block text-3xl font-extrabold text-slate-800">{stats.total}</strong>
      </article>

      <article className="relative overflow-hidden rounded-[22px] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 shadow-[0_18px_45px_rgba(13,76,102,0.08)]">
        <div className="absolute bottom-[-20px] right-[-20px] h-[90px] w-[90px] rounded-full bg-emerald-600/15" />
        <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-600">
          <ShieldCheck size={16} /> {t.insuredPatients}
        </span>
        <strong className="mt-2 block text-3xl font-extrabold text-slate-800">{stats.insured}</strong>
      </article>

      <article className="relative overflow-hidden rounded-[22px] border border-amber-100 bg-gradient-to-br from-amber-50 to-orange-100 p-6 shadow-[0_18px_45px_rgba(13,76,102,0.08)]">
        <div className="absolute bottom-[-20px] right-[-20px] h-[90px] w-[90px] rounded-full bg-orange-500/15" />
        <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-600">
          <CalendarClock size={16} /> {t.followUpPatients}
        </span>
        <strong className="mt-2 block text-3xl font-extrabold text-slate-800">{stats.followUp}</strong>
      </article>
    </section>
  );
}

export default StatsGrid;
