import type { FormEvent } from "react";
import type { PatientFormData } from "../types/patient";

interface PatientFormModalProps {
  form: PatientFormData;
  editingPatientId: string | null;
  statusOptions: string[];
  departmentOptions: string[];
  priorityOptions: string[];
  bloodTypeOptions: string[];
  t: Record<string, string>;
  onClose: () => void;
  onInputChange: (field: keyof PatientFormData, value: string | number | boolean | string[]) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function PatientFormModal({
  form,
  editingPatientId,
  statusOptions,
  departmentOptions,
  priorityOptions,
  bloodTypeOptions,
  t,
  onClose,
  onInputChange,
  onSubmit,
}: PatientFormModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4" onMouseDown={onClose}>
      <section className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(15,31,41,0.24)]" role="dialog" aria-modal="true" aria-labelledby="patient-form-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-cyan-700">Patient Form</p>
            <h2 id="patient-form-title" className="text-xl font-extrabold text-slate-800">{editingPatientId ? t.editPatient : t.addPatient}</h2>
          </div>

          <button className="rounded-full bg-slate-100 p-2 text-xl text-slate-600" type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.fullNameLabel} *
              <input value={form.fullName} onChange={(event) => onInputChange("fullName", event.target.value)} placeholder="Ayşe Yılmaz" autoComplete="name" className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.birthDate} *
              <input type="date" value={form.birthDate} onChange={(event) => onInputChange("birthDate", event.target.value)} max={new Date().toISOString().split("T")[0]} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.appointment} *
              <input type="datetime-local" value={form.appointmentDate.slice(0, 16)} onChange={(event) => onInputChange("appointmentDate", event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.department} *
              <select value={form.department} onChange={(event) => onInputChange("department", event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100">
                <option value="">{t.department}</option>
                {departmentOptions.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.status}
              <select value={form.status} onChange={(event) => onInputChange("status", event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100">
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.priority}
              <select value={form.priority} onChange={(event) => onInputChange("priority", event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100">
                {priorityOptions.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority === "acil" ? "Acil" : "Normal"}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.bloodType}
              <select value={form.bloodType} onChange={(event) => onInputChange("bloodType", event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100">
                <option value="">{t.bloodType}</option>
                {bloodTypeOptions.map((bloodType) => (
                  <option key={bloodType} value={bloodType}>
                    {bloodType}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              {t.score}
              <input type="number" min="0" max="100" value={form.score} onChange={(event) => onInputChange("score", Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              Tanı TR
              <textarea value={form.diagnosis_tr} onChange={(event) => onInputChange("diagnosis_tr", event.target.value)} className="min-h-22 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              Diagnosis EN
              <textarea value={form.diagnosis_en} onChange={(event) => onInputChange("diagnosis_en", event.target.value)} className="min-h-22 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              Not TR
              <textarea value={form.note_tr} onChange={(event) => onInputChange("note_tr", event.target.value)} className="min-h-22 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>

            <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
              Note EN
              <textarea value={form.note_en} onChange={(event) => onInputChange("note_en", event.target.value)} className="min-h-22 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
            </label>
          </div>

          <label className="grid gap-2 text-[13px] font-semibold text-slate-600">
            Tags
            <input value={form.tags.join(", ")} onChange={(event) => onInputChange("tags", event.target.value.split(",").map((tag) => tag.trim()).filter(Boolean))} placeholder="kontrol, acil, takip" className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-4 focus:ring-cyan-100" />
          </label>

          <div className="flex flex-wrap gap-4">
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
              <input type="checkbox" checked={form.isInsured} onChange={(event) => onInputChange("isInsured", event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-cyan-700 focus:ring-cyan-600" />
              {t.insured}
            </label>

            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
              <input type="checkbox" checked={form.isFollowUp} onChange={(event) => onInputChange("isFollowUp", event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-cyan-700 focus:ring-cyan-600" />
              {t.followUp}
            </label>

            <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
              <input type="checkbox" checked={form.isVaccinated} onChange={(event) => onInputChange("isVaccinated", event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-cyan-700 focus:ring-cyan-600" />
              {t.vaccinated}
            </label>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
            <button type="submit" className="rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-extrabold text-white">{editingPatientId ? t.updatePatient : t.savePatient}</button>
            <button className="rounded-xl bg-slate-600 px-4 py-2.5 text-sm font-extrabold text-white" type="button" onClick={onClose}>
              {t.cancel}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default PatientFormModal;
