import { type FormEvent, useEffect, useMemo, useState } from "react";
import { fetchPatients } from "./api/patientsApi";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import PageHeader from "./components/PageHeader";
import PatientFilters from "./components/PatientFilters";
import PatientFormModal from "./components/PatientFormModal";
import PatientTable from "./components/PatientTable";
import StatsGrid from "./components/StatsGrid";
import { translations } from "./i18n/translations";
import type {
  Language,
  PatientFormData,
  PatientRecord,
  SortOption,
} from "./types/patient";

type TableSortKey = SortOption | "department" | "status" | "priority" | "diagnosis";

const emptyForm: PatientFormData = {
  fullName: "",
  birthDate: "",
  appointmentDate: "",
  department: "",
  status: "Bekliyor",
  priority: "normal",
  bloodType: "",
  score: 0,
  note_tr: "",
  note_en: "",
  diagnosis_tr: "",
  diagnosis_en: "",
  isInsured: false,
  isFollowUp: false,
  isVaccinated: false,
  tags: [],
  notes: "",
};

const STORAGE_KEY = "abisena-patients";
const PAGE_SIZE = 8;
const SEARCH_DEBOUNCE_MS = 300;
const statusOptions = ["Bekliyor", "Muayenede", "Tamamlandı", "İptal"];
const departmentOptions = [
  "Kardiyoloji",
  "Nöroloji",
  "Pediatri",
  "Dahiliye",
  "Cerrahi",
  "Ortopedi",
  "Göğüs Hastalıkları",
  "Dermatoloji",
];
const priorityOptions = ["normal", "acil"];
const bloodTypeOptions = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function patientToFormData(patient: PatientRecord): PatientFormData {
  return {
    fullName: patient.fullName,
    birthDate: patient.birthDate,
    appointmentDate: patient.appointmentDate,
    department: patient.department,
    status: patient.status,
    priority: patient.priority,
    bloodType: patient.bloodType,
    score: patient.score,
    note_tr: patient.note_tr,
    note_en: patient.note_en,
    diagnosis_tr: patient.diagnosis_tr,
    diagnosis_en: patient.diagnosis_en,
    isInsured: patient.isInsured,
    isFollowUp: patient.isFollowUp,
    isVaccinated: patient.isVaccinated,
    tags: patient.tags ?? [],
    notes: patient.notes ?? "",
  };
}

function App() {
  const [language, setLanguage] = useState<Language>("tr");
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [form, setForm] = useState<PatientFormData>(emptyForm);

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingPatientId, setEditingPatientId] = useState<string | null>(null);
  const [patientToDelete, setPatientToDelete] = useState<PatientRecord | null>(
    null,
  );

  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [sortBy, setSortBy] = useState<TableSortKey>("appointmentDate");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const t = translations[language];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    async function loadPatients() {
      try {
        setIsLoading(true);
        setError("");

        const storedPatients = window.localStorage.getItem(STORAGE_KEY);
        if (storedPatients) {
          setPatients(JSON.parse(storedPatients));
          setIsLoading(false);
          return;
        }

        const records = await fetchPatients();
        setPatients(Array.isArray(records) ? records : []);
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(Array.isArray(records) ? records : []),
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Hasta kayıtları alınırken bir hata oluştu.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadPatients();
  }, []);

  useEffect(() => {
    if (patients.length > 0) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
    }
  }, [patients]);

  const departments = useMemo(() => {
    return Array.from(
      new Set((patients ?? []).map((patient) => patient.department)),
    ).filter(Boolean);
  }, [patients]);

  const statuses = useMemo(() => {
    return Array.from(
      new Set((patients ?? []).map((patient) => patient.status)),
    ).filter(Boolean);
  }, [patients]);

  const filteredPatients = useMemo(() => {
    const normalizedSearch = debouncedSearchText.trim().toLowerCase();

    return patients
      .filter((patient) => {
        const localizedDiagnosis =
          language === "tr" ? patient.diagnosis_tr : patient.diagnosis_en;

        const searchableText = [
          patient.fullName,
          localizedDiagnosis,
          patient.department,
          patient.status,
          patient.priority,
          patient.bloodType,
          patient.tags?.join(" "),
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch = searchableText.includes(normalizedSearch);
        const matchesStatus =
          statusFilter === "all" || patient.status === statusFilter;
        const matchesDepartment =
          departmentFilter === "all" || patient.department === departmentFilter;

        return matchesSearch && matchesStatus && matchesDepartment;
      })
      .sort((a, b) => {
        const direction = sortDirection === "asc" ? 1 : -1;

        if (sortBy === "score") {
          return (b.score - a.score) * direction;
        }

        if (sortBy === "fullName") {
          return a.fullName.localeCompare(b.fullName) * direction;
        }

        if (sortBy === "department") {
          return a.department.localeCompare(b.department) * direction;
        }

        if (sortBy === "status") {
          return a.status.localeCompare(b.status) * direction;
        }

        if (sortBy === "priority") {
          return a.priority.localeCompare(b.priority) * direction;
        }

        if (sortBy === "diagnosis") {
          const diagnosisA = language === "tr" ? a.diagnosis_tr : a.diagnosis_en;
          const diagnosisB = language === "tr" ? b.diagnosis_tr : b.diagnosis_en;
          return diagnosisA.localeCompare(diagnosisB) * direction;
        }

        return (
          (new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime()) *
          direction
        );
      });
  }, [patients, debouncedSearchText, statusFilter, departmentFilter, sortBy, sortDirection, language]);

  const totalPages = Math.max(1, Math.ceil(filteredPatients.length / PAGE_SIZE));

  const effectiveCurrentPage = Math.min(currentPage, totalPages);

  const visiblePatients = useMemo(() => {
    const startIndex = (effectiveCurrentPage - 1) * PAGE_SIZE;

    return filteredPatients.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredPatients, effectiveCurrentPage]);

  const stats = useMemo(() => {
    return {
      total: patients.length,
      insured: patients.filter((patient) => patient.isInsured).length,
      followUp: patients.filter((patient) => patient.isFollowUp).length,
    };
  }, [patients]);

  function handleInputChange(
    field: keyof PatientFormData,
    value: string | number | boolean | string[],
  ) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function openCreateModal() {
    setEditingPatientId(null);
    setForm(emptyForm);
    setIsFormModalOpen(true);
  }

  function openEditModal(patient: PatientRecord) {
    setEditingPatientId(patient.id);
    setForm(patientToFormData(patient));
    setIsFormModalOpen(true);
  }

  function closeFormModal() {
    setIsFormModalOpen(false);
    setEditingPatientId(null);
    setForm(emptyForm);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !form.fullName.trim() ||
      !form.birthDate ||
      !form.appointmentDate ||
      !form.department.trim()
    ) {
      setError("Lütfen zorunlu alanları doldurun.");
      return;
    }

    const birthDate = new Date(form.birthDate);
    const appointmentDate = new Date(form.appointmentDate);

    if (appointmentDate < birthDate) {
      setError("Randevu tarihi doğum tarihinden önce olamaz.");
      return;
    }

    if (editingPatientId) {
      setPatients((prev) =>
        prev.map((patient) =>
          patient.id === editingPatientId
            ? {
                ...patient,
                ...form,
              }
            : patient,
        ),
      );
      setFeedback("Hasta kaydı güncellendi.");
      closeFormModal();
      return;
    }

    const newPatient: PatientRecord = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...form,
    };

    setPatients((prev) => [newPatient, ...prev]);
    setFeedback("Yeni hasta kaydı eklendi.");
    closeFormModal();
  }

  function confirmDeletePatient() {
    if (!patientToDelete) return;

    setPatients((prev) =>
      prev.filter((patient) => patient.id !== patientToDelete.id),
    );

    if (editingPatientId === patientToDelete.id) {
      closeFormModal();
    }

    setFeedback("Hasta kaydı silindi.");
    setPatientToDelete(null);
  }

  function handleSortChange(nextSortBy: TableSortKey) {
    setCurrentPage(1);

    if (nextSortBy === sortBy) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }

    setSortBy(nextSortBy);
    setSortDirection("asc");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 px-4 py-5 md:px-8 lg:px-10">
      <PageHeader
        language={language}
        t={t}
        onLanguageToggle={() => setLanguage((prev) => (prev === "tr" ? "en" : "tr"))}
        onCreatePatient={openCreateModal}
      />

      <StatsGrid stats={stats} t={t} />

      {feedback && <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{feedback}</p>}

      <PatientFilters
        searchText={searchText}
        statusFilter={statusFilter}
        departmentFilter={departmentFilter}
        sortBy={sortBy}
        statuses={statuses}
        departments={departments}
        visibleCount={filteredPatients.length}
        t={t}
        onSearchChange={(value) => {
          setSearchText(value);
          setCurrentPage(1);
        }}
        onStatusChange={(value) => {
          setStatusFilter(value);
          setCurrentPage(1);
        }}
        onDepartmentChange={(value) => {
          setDepartmentFilter(value);
          setCurrentPage(1);
        }}
        onSortChange={handleSortChange}
        onClearSearch={() => {
          setSearchText("");
          setCurrentPage(1);
        }}
        onClearStatus={() => {
          setStatusFilter("all");
          setCurrentPage(1);
        }}
        onClearDepartment={() => {
          setDepartmentFilter("all");
          setCurrentPage(1);
        }}
        onClearSort={() => {
          setSortBy("appointmentDate");
          setSortDirection("asc");
          setCurrentPage(1);
        }}
      />

      {isLoading && <p className="text-center text-sm text-slate-500">{t.loading}</p>}

      {error && <p className="text-center text-sm font-semibold text-rose-600">{error}</p>}

      {!isLoading && !error && (
        <PatientTable
          patients={visiblePatients}
          language={language}
          t={t}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortChange={handleSortChange}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onEdit={openEditModal}
          onDelete={(patient) => setPatientToDelete(patient)}
        />
      )}

      {isFormModalOpen && (
        <PatientFormModal
          form={form}
          editingPatientId={editingPatientId}
          statusOptions={statusOptions}
          departmentOptions={departmentOptions}
          priorityOptions={priorityOptions}
          bloodTypeOptions={bloodTypeOptions}
          t={t}
          onClose={closeFormModal}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
        />
      )}

      {patientToDelete && (
        <DeleteConfirmModal
          patient={patientToDelete}
          t={t}
          onCancel={() => setPatientToDelete(null)}
          onConfirm={confirmDeletePatient}
        />
      )}
    </main>
  );
}

export default App;
