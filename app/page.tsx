'use client';

import React, { useState, useMemo } from 'react';
import { Users, UserCheck, UserPlus, Trash2, Plus, Award, TrendingUp } from 'lucide-react';

// --- Types ---
interface StudentGrade {
  id: number;
  nama: string;
  jenisKelamin: 'L' | 'P';
  matematika: number;
  bIndonesia: number;
  bInggris: number;
  ipa: number;
  ips: number;
}

// --- Subject Labels ---
const SUBJECTS: { key: keyof Omit<StudentGrade, 'id' | 'nama' | 'jenisKelamin'>; label: string }[] = [
  { key: 'matematika', label: 'MTK' },
  { key: 'bIndonesia', label: 'B.IND' },
  { key: 'bInggris', label: 'B.ING' },
  { key: 'ipa', label: 'IPA' },
  { key: 'ips', label: 'IPS' },
];

// --- Initial Data ---
const initialStudents: StudentGrade[] = [
  { id: 1, nama: 'Muhamad Azis Bintang Samudra XI.3', jenisKelamin: 'L', matematika: 88, bIndonesia: 85, bInggris: 90, ipa: 86, ips: 82 },
  { id: 2, nama: 'Rofifah Nurkhairy XI.3', jenisKelamin: 'P', matematika: 92, bIndonesia: 95, bInggris: 88, ipa: 90, ips: 89 },
  { id: 3, nama: 'Ainiya azmi shafa XI.3', jenisKelamin: 'P', matematika: 85, bIndonesia: 88, bInggris: 92, ipa: 84, ips: 85 },
  { id: 4, nama: 'alghani Haikal Rahman XI.3', jenisKelamin: 'L', matematika: 78, bIndonesia: 80, bInggris: 75, ipa: 82, ips: 79 },
  { id: 5, nama: 'Ara Miskya Tabita XI.3', jenisKelamin: 'P', matematika: 95, bIndonesia: 90, bInggris: 94, ipa: 91, ips: 88 },
  { id: 6, nama: 'Arfi Dimas Wikrama XI.3', jenisKelamin: 'L', matematika: 82, bIndonesia: 85, bInggris: 80, ipa: 86, ips: 84 },
  { id: 7, nama: 'Atharana Hazmi Rafif XI.3', jenisKelamin: 'L', matematika: 89, bIndonesia: 82, bInggris: 85, ipa: 90, ips: 86 },
  { id: 8, nama: 'Aurelia Azzahra Inayah Santoso XI.3', jenisKelamin: 'P', matematika: 91, bIndonesia: 94, bInggris: 95, ipa: 89, ips: 92 },
  { id: 9, nama: 'Avril Indah Kirana XI.3', jenisKelamin: 'P', matematika: 87, bIndonesia: 89, bInggris: 90, ipa: 85, ips: 88 },
  { id: 10, nama: 'Dzaki Zayyan Fadhailir Robby XI.3', jenisKelamin: 'L', matematika: 90, bIndonesia: 85, bInggris: 88, ipa: 92, ips: 87 },
  { id: 11, nama: 'Eksak Munajat Pratama XI.3', jenisKelamin: 'L', matematika: 84, bIndonesia: 80, bInggris: 82, ipa: 88, ips: 85 },
  { id: 12, nama: 'Faiz Satya Dhanurendra XI.3', jenisKelamin: 'L', matematika: 93, bIndonesia: 88, bInggris: 90, ipa: 94, ips: 89 },
  { id: 13, nama: 'Ganesha Teguh Syahriza XI.3', jenisKelamin: 'L', matematika: 86, bIndonesia: 84, bInggris: 88, ipa: 85, ips: 87 },
  { id: 14, nama: 'Ghazy Alkamil Ahmad XI.3', jenisKelamin: 'L', matematika: 88, bIndonesia: 86, bInggris: 91, ipa: 89, ips: 85 },
  { id: 15, nama: 'Ikhsan Dzaky Rakan XI.3', jenisKelamin: 'L', matematika: 85, bIndonesia: 82, bInggris: 80, ipa: 87, ips: 84 },
  { id: 16, nama: 'Irsyad Al Ghifari Fauzi XI.1', jenisKelamin: 'L', matematika: 92, bIndonesia: 89, bInggris: 93, ipa: 91, ips: 88 },
  { id: 17, nama: 'Kayana Amira Kinanti XI.3', jenisKelamin: 'P', matematika: 90, bIndonesia: 95, bInggris: 92, ipa: 88, ips: 91 },
  { id: 18, nama: 'Keyla Adisti Santoso XI.3', jenisKelamin: 'P', matematika: 89, bIndonesia: 91, bInggris: 88, ipa: 85, ips: 90 },
  { id: 19, nama: 'Khonsa Nurina Utami XI.3', jenisKelamin: 'P', matematika: 94, bIndonesia: 96, bInggris: 95, ipa: 92, ips: 94 },
  { id: 20, nama: 'Marisa Salma XI.3', jenisKelamin: 'P', matematika: 86, bIndonesia: 88, bInggris: 90, ipa: 84, ips: 89 },
  { id: 21, nama: 'Moch. Farhat Alfaridzi XI.6', jenisKelamin: 'L', matematika: 81, bIndonesia: 80, bInggris: 78, ipa: 83, ips: 82 },
  { id: 22, nama: 'Muhamad Raihan Akash Ardhani XI.3', jenisKelamin: 'L', matematika: 87, bIndonesia: 85, bInggris: 89, ipa: 88, ips: 86 },
  { id: 23, nama: 'Muhammad Alif Arridho XI.4', jenisKelamin: 'L', matematika: 90, bIndonesia: 88, bInggris: 85, ipa: 92, ips: 89 },
  { id: 24, nama: 'Muhammad Aulia Rahman XI.3', jenisKelamin: 'L', matematika: 92, bIndonesia: 86, bInggris: 88, ipa: 90, ips: 87 }
];

// --- Helper ---
function calculateAverage(student: StudentGrade): number {
  const total = student.matematika + student.bIndonesia + student.bInggris + student.ipa + student.ips;
  return Math.round((total / 5) * 100) / 100;
}

function getGradeColor(value: number): string {
  if (value >= 90) return 'text-emerald-600 dark:text-emerald-400';
  if (value >= 80) return 'text-blue-600 dark:text-blue-400';
  if (value >= 70) return 'text-amber-600 dark:text-amber-400';
  return 'text-red-600 dark:text-red-400';
}

function getAverageBadge(avg: number): string {
  if (avg >= 90) return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/20';
  if (avg >= 80) return 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/20';
  if (avg >= 70) return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/20';
  return 'bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/20';
}

// --- Component ---
export default function Home() {
  const [students, setStudents] = useState<StudentGrade[]>(initialStudents);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState({ nama: '', jenisKelamin: 'L' as 'L' | 'P' });
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // --- Statistics ---
  const stats = useMemo(() => {
    const total = students.length;
    const male = students.filter(s => s.jenisKelamin === 'L').length;
    const female = students.filter(s => s.jenisKelamin === 'P').length;
    return { total, male, female };
  }, [students]);

  const classAverage = useMemo(() => {
    if (students.length === 0) return 0;
    const sum = students.reduce((acc, s) => acc + calculateAverage(s), 0);
    return Math.round((sum / students.length) * 100) / 100;
  }, [students]);

  // --- Handlers ---
  const showNotif = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleGradeChange = (studentId: number, subject: keyof Omit<StudentGrade, 'id' | 'nama' | 'jenisKelamin'>, value: string) => {
    const numValue = Math.min(100, Math.max(0, parseInt(value) || 0));
    setStudents(prev =>
      prev.map(s => (s.id === studentId ? { ...s, [subject]: numValue } : s))
    );
  };

  const handleAddStudent = () => {
    if (!newStudent.nama.trim()) {
      showNotif('Nama siswa tidak boleh kosong!', 'error');
      return;
    }
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    setStudents(prev => [
      ...prev,
      {
        id: newId,
        nama: newStudent.nama.trim(),
        jenisKelamin: newStudent.jenisKelamin,
        matematika: 0,
        bIndonesia: 0,
        bInggris: 0,
        ipa: 0,
        ips: 0,
      },
    ]);
    setNewStudent({ nama: '', jenisKelamin: 'L' });
    setShowAddForm(false);
    showNotif(`${newStudent.nama.trim()} berhasil ditambahkan!`, 'success');
  };

  const handleDeleteStudent = (id: number) => {
    const student = students.find(s => s.id === id);
    setStudents(prev => prev.filter(s => s.id !== id));
    showNotif(`${student?.nama || 'Siswa'} telah dihapus.`, 'success');
  };

  return (
    <div className="w-full bg-card/70 backdrop-blur-xl border border-white/10 dark:border-white/10 shadow-2xl rounded-3xl p-6 sm:p-8 animate-slide-up">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
          <Award className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-1 bg-gradient-to-br from-indigo-500 to-purple-600 dark:from-indigo-200 dark:to-indigo-400 bg-clip-text text-transparent">
          Daftar Nilai Raport
        </h1>
        <p className="text-muted-foreground text-sm">Semester Ganjil — Tahun Ajaran 2025/2026</p>
      </div>

      {/* Stat Badges */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6 animate-fade-in">
        {/* Total Students */}
        <div className="flex flex-col items-center gap-1.5 p-3 sm:p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 transition-all hover:scale-[1.03] hover:shadow-md">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/20 flex items-center justify-center">
            <Users className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <span className="text-xl sm:text-2xl font-bold text-indigo-700 dark:text-indigo-300">{stats.total}</span>
          <span className="text-[11px] sm:text-xs text-muted-foreground font-medium">Total Siswa</span>
        </div>

        {/* Male */}
        <div className="flex flex-col items-center gap-1.5 p-3 sm:p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 transition-all hover:scale-[1.03] hover:shadow-md">
          <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <UserCheck className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
          </div>
          <span className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-300">{stats.male}</span>
          <span className="text-[11px] sm:text-xs text-muted-foreground font-medium">Laki-laki</span>
        </div>

        {/* Female */}
        <div className="flex flex-col items-center gap-1.5 p-3 sm:p-4 rounded-2xl bg-pink-500/10 border border-pink-500/20 transition-all hover:scale-[1.03] hover:shadow-md">
          <div className="w-9 h-9 rounded-xl bg-pink-500/20 flex items-center justify-center">
            <UserPlus className="w-4.5 h-4.5 text-pink-600 dark:text-pink-400" />
          </div>
          <span className="text-xl sm:text-2xl font-bold text-pink-700 dark:text-pink-300">{stats.female}</span>
          <span className="text-[11px] sm:text-xs text-muted-foreground font-medium">Perempuan</span>
        </div>
      </div>

      {/* Class Average */}
      <div className="flex items-center justify-between px-4 py-3 mb-5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">Rata-rata Kelas</span>
        </div>
        <span className={`text-lg font-bold px-3 py-0.5 rounded-lg border ${getAverageBadge(classAverage)}`}>
          {classAverage}
        </span>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-black/20 mb-4 animate-fade-in">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="p-3 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold text-xs border-b border-black/10 dark:border-white/10 sticky left-0 bg-indigo-50 dark:bg-indigo-950/50 z-10">
                Nama
              </th>
              <th className="p-3 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold text-xs border-b border-black/10 dark:border-white/10 text-center w-10">
                L/P
              </th>
              {SUBJECTS.map(sub => (
                <th key={sub.key} className="p-3 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold text-xs border-b border-black/10 dark:border-white/10 text-center">
                  {sub.label}
                </th>
              ))}
              <th className="p-3 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-semibold text-xs border-b border-black/10 dark:border-white/10 text-center">
                Rata²
              </th>
              <th className="p-3 bg-indigo-500/10 border-b border-black/10 dark:border-white/10 w-8" />
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-8 text-center text-muted-foreground text-sm">
                  Belum ada data siswa. Klik tombol + untuk menambahkan.
                </td>
              </tr>
            ) : (
              students.map((student, idx) => {
                const avg = calculateAverage(student);
                return (
                  <tr
                    key={student.id}
                    className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    {/* Name */}
                    <td className="p-3 text-sm border-b border-black/5 dark:border-white/5 group-last:border-none font-medium whitespace-nowrap sticky left-0 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10">
                      {student.nama}
                    </td>

                    {/* Gender */}
                    <td className="p-3 text-sm border-b border-black/5 dark:border-white/5 group-last:border-none text-center">
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-[11px] font-bold ${
                        student.jenisKelamin === 'L'
                          ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                          : 'bg-pink-500/15 text-pink-700 dark:text-pink-300'
                      }`}>
                        {student.jenisKelamin}
                      </span>
                    </td>

                    {/* Subject Grades */}
                    {SUBJECTS.map(sub => (
                      <td key={sub.key} className="p-2 border-b border-black/5 dark:border-white/5 group-last:border-none text-center">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={student[sub.key]}
                          onChange={e => handleGradeChange(student.id, sub.key, e.target.value)}
                          className={`w-14 text-center text-sm font-semibold p-1.5 rounded-lg bg-transparent border border-transparent hover:border-black/10 dark:hover:border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all ${getGradeColor(student[sub.key])}`}
                        />
                      </td>
                    ))}

                    {/* Average */}
                    <td className="p-3 border-b border-black/5 dark:border-white/5 group-last:border-none text-center">
                      <span className={`inline-block text-sm font-bold px-2 py-0.5 rounded-md border ${getAverageBadge(avg)}`}>
                        {avg}
                      </span>
                    </td>

                    {/* Delete */}
                    <td className="p-2 border-b border-black/5 dark:border-white/5 group-last:border-none text-center">
                      <button
                        onClick={() => handleDeleteStudent(student.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                        title="Hapus siswa"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Add Student Section */}
      {showAddForm ? (
        <div className="animate-fade-in flex flex-col gap-3 p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
          <p className="text-sm font-semibold text-foreground">Tambah Siswa Baru</p>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Nama lengkap siswa"
              value={newStudent.nama}
              onChange={e => setNewStudent(prev => ({ ...prev, nama: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAddStudent()}
              className="flex-1 p-2.5 bg-black/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl text-foreground text-sm outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 placeholder:text-muted-foreground/50"
              autoFocus
            />
            <select
              value={newStudent.jenisKelamin}
              onChange={e => setNewStudent(prev => ({ ...prev, jenisKelamin: e.target.value as 'L' | 'P' }))}
              className="w-16 p-2.5 bg-black/5 dark:bg-black/20 border border-black/10 dark:border-white/10 rounded-xl text-foreground text-sm outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 appearance-none text-center"
            >
              <option value="L" className="bg-background text-foreground">L</option>
              <option value="P" className="bg-background text-foreground">P</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleAddStudent}
              className="flex-1 py-2.5 px-4 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 shadow-lg shadow-indigo-500/20 transition-all"
            >
              Simpan
            </button>
            <button
              onClick={() => { setShowAddForm(false); setNewStudent({ nama: '', jenisKelamin: 'L' }); }}
              className="py-2.5 px-4 text-sm font-medium rounded-xl text-muted-foreground hover:text-foreground bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-all"
            >
              Batal
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full group flex justify-center items-center gap-2 py-3 px-4 border-2 border-dashed border-black/10 dark:border-white/10 hover:border-indigo-500/50 rounded-xl text-sm font-medium text-muted-foreground hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:bg-indigo-500/5"
        >
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
          Tambah Siswa
        </button>
      )}

      {/* Notification */}
      {notification && (
        <div className={`mt-4 p-3.5 rounded-xl text-sm font-medium text-center animate-fade-in ${
          notification.type === 'success'
            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
            : 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
        }`}>
          {notification.message}
        </div>
      )}
    </div>
  );
}
