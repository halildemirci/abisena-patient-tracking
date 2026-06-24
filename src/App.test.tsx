import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { fetchPatients } from './api/patientsApi';

vi.mock('./api/patientsApi', () => ({
  fetchPatients: vi.fn(),
}));

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(fetchPatients).mockReset();
  });
  it('renders the app title and allows opening the create modal', async () => {
    render(<App />);

    expect(screen.getByText('Hasta Takip Sistemi')).toBeInTheDocument();

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /yeni hasta/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('shows pagination controls for larger patient lists', async () => {
    vi.mocked(fetchPatients).mockResolvedValue(
      Array.from({ length: 15 }, (_, index) => ({
        id: `patient-${index}`,
        fullName: `Hasta ${index}`,
        birthDate: '1990-01-01',
        appointmentDate: '2026-01-01T09:00:00.000Z',
        createdAt: '2026-01-01T09:00:00.000Z',
        department: 'Kardiyoloji',
        status: 'Bekliyor',
        priority: 'normal',
        bloodType: 'A+',
        score: 10,
        note_tr: '',
        note_en: '',
        diagnosis_tr: 'Tanı',
        diagnosis_en: 'Diagnosis',
        isInsured: true,
        isFollowUp: false,
        isVaccinated: true,
        tags: [],
      })),
    );

    render(<App />);

    expect(await screen.findByText(/sayfa/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '2' })).toBeInTheDocument();
  });

  it('changes the visible page when a pagination button is clicked', async () => {
    vi.mocked(fetchPatients).mockResolvedValue(
      Array.from({ length: 15 }, (_, index) => ({
        id: `patient-${index}`,
        fullName: `Hasta ${index}`,
        birthDate: '1990-01-01',
        appointmentDate: '2026-01-01T09:00:00.000Z',
        createdAt: '2026-01-01T09:00:00.000Z',
        department: 'Kardiyoloji',
        status: 'Bekliyor',
        priority: 'normal',
        bloodType: 'A+',
        score: 10,
        note_tr: '',
        note_en: '',
        diagnosis_tr: 'Tanı',
        diagnosis_en: 'Diagnosis',
        isInsured: true,
        isFollowUp: false,
        isVaccinated: true,
        tags: [],
      })),
    );

    render(<App />);

    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: '2' }));

    expect(await screen.findByText(/sayfa 2/i)).toBeInTheDocument();
  });

  it('shows clear labels for the filter controls', async () => {
    render(<App />);

    expect(await screen.findByLabelText(/arama/i)).toBeInTheDocument();
    expect(await screen.findByLabelText(/durum/i)).toBeInTheDocument();
    expect(await screen.findByLabelText(/departman/i)).toBeInTheDocument();
    expect(await screen.findByLabelText(/sıralama/i)).toBeInTheDocument();
  });

  it('shows priority options with consistent title case labels', async () => {
    render(<App />);

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /yeni hasta/i }));

    expect(screen.getByRole('option', { name: 'Normal' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Acil' })).toBeInTheDocument();
  });

  it('keeps the light theme layout in the header controls', async () => {
    render(<App />);

    const user = userEvent.setup();
    const app = screen.getByRole('main');
    const languageToggle = screen.getByRole('button', { name: /^EN$/i });

    expect(app).not.toHaveClass('theme-dark');

    await user.click(languageToggle);

    expect(screen.getByRole('button', { name: /^TR$/i })).toBeInTheDocument();
  });
});
