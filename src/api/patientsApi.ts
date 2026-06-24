import type { PatientRecord } from "../types/patient";

const API_URL = "https://v0-json-api-three.vercel.app/api/data";

export async function fetchPatients(): Promise<PatientRecord[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Hasta kayıtları alınırken bir hata oluştu.");
  }

  const data = await response.json();

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data.data)) {
    return data.data;
  }

  return [];
}