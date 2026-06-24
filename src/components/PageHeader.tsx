import { Plus, Globe2, Stethoscope } from "lucide-react";
import type { Language } from "../types/patient";

interface PageHeaderProps {
  language: Language;
  t: Record<string, string>;
  onLanguageToggle: () => void;
  onCreatePatient: () => void;
}

function PageHeader({ language, t, onLanguageToggle, onCreatePatient }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-5 rounded-[28px] bg-gradient-to-br from-[#0f5f78] via-[#157e7f] to-[#1f7f8d] p-6 text-white shadow-[0_22px_55px_rgba(8,65,92,0.22)] md:flex-row md:items-center md:justify-between md:px-8 md:py-7">
      <div className="max-w-2xl">
        <p className="mb-2 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-white/85">
          <Stethoscope size={14} /> Abisena / Panates Case Study
        </p>
        <h1 className="text-2xl font-extrabold tracking-[-0.02em] md:text-[34px]">{t.appTitle}</h1>
        <p className="mt-2 text-sm text-white/90">{t.appSubtitle}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-extrabold text-cyan-700" type="button" onClick={onCreatePatient}>
          <Plus size={16} /> {t.newPatient}
        </button>

        <button className="inline-flex min-w-[56px] items-center justify-center gap-2 rounded-full bg-white/90 px-4 py-3 text-sm font-extrabold text-cyan-700" type="button" onClick={onLanguageToggle}>
          <Globe2 size={16} /> {language === "tr" ? "EN" : "TR"}
        </button>
      </div>
    </header>
  );
}

export default PageHeader;
