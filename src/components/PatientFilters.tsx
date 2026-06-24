import { Search, Filter, Building2, ArrowUpDown, X } from "lucide-react";
import type { SortOption } from "../types/patient";

interface PatientFiltersProps {
  searchText: string;
  statusFilter: string;
  departmentFilter: string;
  sortBy: SortOption;
  statuses: string[];
  departments: string[];
  visibleCount: number;
  t: Record<string, string>;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onClearSearch: () => void;
  onClearStatus: () => void;
  onClearDepartment: () => void;
  onClearSort: () => void;
}

function PatientFilters({
  searchText,
  statusFilter,
  departmentFilter,
  sortBy,
  statuses,
  departments,
  visibleCount,
  t,
  onSearchChange,
  onStatusChange,
  onDepartmentChange,
  onSortChange,
  onClearSearch,
  onClearStatus,
  onClearDepartment,
  onClearSort,
}: PatientFiltersProps) {
  const activeFilters = [
    searchText
      ? {
          key: "search",
          label: `${t.searchLabel}: ${searchText}`,
          icon: <Search size={12} />,
          onRemove: onClearSearch,
        }
      : null,
    statusFilter !== "all"
      ? {
          key: "status",
          label: `${t.statusLabel}: ${statusFilter}`,
          icon: <Filter size={12} />,
          onRemove: onClearStatus,
        }
      : null,
    departmentFilter !== "all"
      ? {
          key: "department",
          label: `${t.departmentLabel}: ${departmentFilter}`,
          icon: <Building2 size={12} />,
          onRemove: onClearDepartment,
        }
      : null,
    sortBy !== "appointmentDate"
      ? {
          key: "sort",
          label: `${t.sortLabel}: ${t[sortBy] ?? sortBy}`,
          icon: <ArrowUpDown size={12} />,
          onRemove: onClearSort,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_18px_45px_rgba(13,76,102,0.08)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-slate-800">{t.filtersTitle}</h2>
        <span className="text-sm font-semibold text-slate-500">{visibleCount} kayıt</span>
      </div>

      {activeFilters.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2" aria-live="polite">
          {activeFilters.map((filter) => (
            <button key={filter.key} type="button" className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-2 text-[12px] font-semibold text-cyan-700" onClick={filter.onRemove}>
              {filter.icon}
              <span>{filter.label}</span>
              <X size={12} />
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-3 xl:grid-cols-[1.4fr_repeat(3,minmax(0,0.8fr))]">
        <div className="flex flex-col gap-2">
          <label htmlFor="patient-search" className="text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
            {t.searchLabel}
          </label>
          <input
            id="patient-search"
            value={searchText}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="status-filter" className="text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
            {t.statusLabel}
          </label>
          <select id="status-filter" value={statusFilter} onChange={(event) => onStatusChange(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100">
            <option value="all">{t.allStatuses}</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="department-filter" className="text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
            {t.departmentLabel}
          </label>
          <select id="department-filter" value={departmentFilter} onChange={(event) => onDepartmentChange(event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100">
            <option value="all">{t.allDepartments}</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="sort-filter" className="text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
            {t.sortLabel}
          </label>
          <select id="sort-filter" value={sortBy} onChange={(event) => onSortChange(event.target.value as SortOption)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100">
            <option value="appointmentDate">{t.appointmentDate}</option>
            <option value="score">{t.score}</option>
            <option value="fullName">{t.fullName}</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default PatientFilters;
