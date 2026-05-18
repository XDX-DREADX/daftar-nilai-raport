// ===========================================================
// lib/gas.ts — Frontend fetch utility for Daftar Nilai Raport
// ===========================================================

// TODO: Replace with your deployed Google Apps Script Web App URL.
// Leave empty string '' for local-only testing (no network calls).
export const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw6XNNUhFCxCn3dvSC_sZK1HwceKACgpXil8GE8X-sG7z-bKBPEqZk3xkmm17ARw0VP3g/exec';

// --- Data Interfaces ---

export interface StudentGrade {
  nama: string;
  jenisKelamin: 'L' | 'P' | string;
  kelas: string;
  matematika: number;
  bIndonesia: number;
  bInggris: number;
  ipa: number;
  ips: number;
}

export interface StudentGradeResponse extends StudentGrade {
  timestamp: string;
  rataRata: number;
}

export interface GASResponse<T = unknown> {
  status: 'success' | 'error';
  message: string;
  count?: number;
  data?: T;
}

// --- Submit Grade Data (POST) ---

export async function submitGrade(data: StudentGrade): Promise<GASResponse> {
  if (!SCRIPT_URL) {
    // Simulate network delay for local testing
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('[LOCAL] Grade submission simulated:', data);
    return {
      status: 'success',
      message: 'Data disimpan lokal (SCRIPT_URL belum diatur).',
      data: { nama: data.nama, rataRata: 0 },
    };
  }

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result: GASResponse = await response.json();
    return result;
  } catch (error) {
    console.error('[GAS] Error submitting grade:', error);
    throw error;
  }
}

// --- Fetch All Grades (GET) ---

export async function fetchGrades(): Promise<StudentGradeResponse[]> {
  if (!SCRIPT_URL) {
    console.log('[LOCAL] No SCRIPT_URL set. Returning empty array.');
    return [];
  }

  try {
    const response = await fetch(SCRIPT_URL);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result: GASResponse<StudentGradeResponse[]> = await response.json();

    if (result.status === 'error') {
      console.error('[GAS] Server error:', result.message);
      return [];
    }

    return result.data || [];
  } catch (error) {
    console.error('[GAS] Error fetching grades:', error);
    return [];
  }
}
