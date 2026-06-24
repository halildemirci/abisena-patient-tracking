import { Trash2 } from "lucide-react";
import type { PatientRecord } from "../types/patient";

interface DeleteConfirmModalProps {
  patient: PatientRecord;
  t: Record<string, string>;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteConfirmModal({ patient, t, onCancel, onConfirm }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4" onMouseDown={onCancel}>
      <section className="w-full max-w-md rounded-[24px] border border-slate-200 bg-white p-6 text-center shadow-[0_24px_70px_rgba(15,31,41,0.24)]" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-700">
          <Trash2 size={24} />
        </div>

        <h2 className="text-lg font-extrabold text-slate-800">{t.deletePatient}</h2>

        <p className="mt-2 font-semibold text-slate-600">
          <strong>{patient.fullName}</strong>
        </p>

        <p className="mt-2 text-sm text-slate-500">{t.deleteConfirmText}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-extrabold text-slate-700" type="button" onClick={onCancel}>
            {t.cancel}
          </button>

          <button className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-extrabold text-white" type="button" onClick={onConfirm}>
            {t.confirmDelete}
          </button>
        </div>
      </section>
    </div>
  );
}

export default DeleteConfirmModal;
