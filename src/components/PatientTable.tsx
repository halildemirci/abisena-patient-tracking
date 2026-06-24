import { AlertCircle, ChevronLeft, ChevronRight, Clock3, PencilLine, ShieldCheck, Trash2, TriangleAlert } from "lucide-react";
import type { Language, PatientRecord, SortOption } from "../types/patient";

interface PatientTableProps {
  patients: PatientRecord[];
  language: Language;
  t: Record<string, string>;
  sortBy: SortOption | "department" | "status" | "priority" | "diagnosis";
  sortDirection: "asc" | "desc";
  currentPage: number;
  totalPages: number;
  onSortChange: (value: SortOption | "department" | "status" | "priority" | "diagnosis") => void;
  onPageChange: (page: number) => void;
  onEdit: (patient: PatientRecord) => void;
  onDelete: (patient: PatientRecord) => void;
}

function PatientTable({
  patients,
  language,
  t,
  sortBy,
  sortDirection,
  currentPage,
  totalPages,
  onSortChange,
  onPageChange,
  onEdit,
  onDelete,
}: PatientTableProps) {
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);
  const visiblePageNumbers = pageNumbers.filter((page) => page >= startPage && page <= endPage);

  return (
    <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(13,76,102,0.08)]">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="text-lg font-extrabold text-slate-800">{t.patientList}</h2>
      </div>

      {patients.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-slate-500">{t.noRecords}</p>
      ) : (
        <div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
                    <button className="inline-flex items-center gap-1 text-left font-extrabold" type="button" onClick={() => onSortChange("fullName")}>
                      {t.fullName} {sortBy === "fullName" ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
                    <button className="inline-flex items-center gap-1 text-left font-extrabold" type="button" onClick={() => onSortChange("department")}>
                      {t.department} {sortBy === "department" ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
                    <button className="inline-flex items-center gap-1 text-left font-extrabold" type="button" onClick={() => onSortChange("diagnosis")}>
                      {t.diagnosis} {sortBy === "diagnosis" ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
                    <button className="inline-flex items-center gap-1 text-left font-extrabold" type="button" onClick={() => onSortChange("appointmentDate")}>
                      {t.appointment} {sortBy === "appointmentDate" ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
                    <button className="inline-flex items-center gap-1 text-left font-extrabold" type="button" onClick={() => onSortChange("status")}>
                      {t.status} {sortBy === "status" ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">
                    <button className="inline-flex items-center gap-1 text-left font-extrabold" type="button" onClick={() => onSortChange("priority")}>
                      {t.priority} {sortBy === "priority" ? (sortDirection === "asc" ? "↑" : "↓") : "↕"}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-extrabold uppercase tracking-[0.03em] text-slate-500">{t.actions}</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 bg-white">
                {patients.map((patient) => {
                  const diagnosis = language === "tr" ? patient.diagnosis_tr : patient.diagnosis_en;

                  return (
                    <tr key={patient.id} className="align-top text-sm text-slate-600">
                      <td className="px-4 py-4">
                        <div className="font-extrabold text-slate-800">{patient.fullName}</div>
                        <div className="mt-1 text-xs text-slate-500">{patient.bloodType}</div>
                      </td>

                      <td className="px-4 py-4">{patient.department}</td>

                      <td className="px-4 py-4">{diagnosis || "-"}</td>

                      <td className="px-4 py-4">
                        {new Date(patient.appointmentDate).toLocaleString(language === "tr" ? "tr-TR" : "en-US")}
                      </td>

                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-[12px] font-semibold text-slate-700">
                          {patient.status === "Tamamlandı" ? (
                            <ShieldCheck size={13} />
                          ) : patient.status === "İptal" ? (
                            <AlertCircle size={13} />
                          ) : (
                            <Clock3 size={13} />
                          )}
                          {patient.status}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span className={patient.priority.toLowerCase() === "acil" ? "inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1.5 text-[12px] font-semibold text-rose-700" : "inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-[12px] font-semibold text-emerald-700"}>
                          {patient.priority === "acil" ? <TriangleAlert size={13} /> : <ShieldCheck size={13} />}
                          {patient.priority === "acil" ? "Acil" : "Normal"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-2">
                          <button className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-2 text-sm font-semibold text-cyan-700" type="button" onClick={() => onEdit(patient)}>
                            <PencilLine size={14} /> {t.edit}
                          </button>

                          <button className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700" type="button" onClick={() => onDelete(patient)}>
                            <Trash2 size={14} /> {t.delete}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 md:flex-row md:items-center md:justify-between" aria-label="pagination">
            <span className="text-sm font-semibold text-slate-500">
              Sayfa {currentPage} / {totalPages}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button className="rounded-full border border-slate-200 p-2 text-slate-500 disabled:cursor-not-allowed disabled:opacity-50" type="button" onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1} aria-label="Önceki sayfa">
                <ChevronLeft size={16} />
              </button>
              {visiblePageNumbers.map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => onPageChange(pageNumber)}
                  className={pageNumber === currentPage ? "rounded-full bg-cyan-700 px-3 py-2 text-sm font-extrabold text-white" : "rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600"}
                >
                  {pageNumber}
                </button>
              ))}
              <button className="rounded-full border border-slate-200 p-2 text-slate-500 disabled:cursor-not-allowed disabled:opacity-50" type="button" onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} aria-label="Sonraki sayfa">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default PatientTable;
