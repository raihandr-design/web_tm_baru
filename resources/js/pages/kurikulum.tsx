import React, { useMemo, useState } from 'react';
import { Head, Link } from '@inertiajs/react';

interface Course {
  id: number;
  code: string;
  name: string;
  sks: number;
  category: string;
}

interface SemesterGroup {
  semester: number;
  total_sks: number;
  courses: Course[];
}

interface Props {
  semesters: SemesterGroup[];
  summary: {
    total_sks: number;
    total_semesters: number;
    degree: string;
    accreditation: string;
  };
}

const categoryBadgeColors: Record<string, string> = {
  'Dasar Sains': 'bg-sky-50 text-sky-700 border-sky-200',
  'Dasar Teknik': 'bg-slate-100 text-slate-700 border-slate-200',
  Geosains: 'bg-amber-50 text-amber-800 border-amber-200',
  Reservoir: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Pemboran: 'bg-orange-50 text-orange-700 border-orange-200',
  Produksi: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'HSE & Manajemen': 'bg-rose-50 text-rose-700 border-rose-200',
  'Energi Terbarukan': 'bg-teal-50 text-teal-700 border-teal-200',
  'Keahlian Inti': 'bg-purple-50 text-purple-700 border-purple-200',
  Pilihan: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  'Tugas Akhir': 'bg-blue-50 text-blue-700 border-blue-200',
  'Wajib Umum': 'bg-gray-100 text-gray-600 border-gray-200',
};

export default function Kurikulum({ semesters = [], summary }: Props) {
  const [selectedSemester, setSelectedSemester] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSemesters = useMemo(() => {
    return semesters
      .filter((sem) =>
        selectedSemester === 'all' ? true : sem.semester === selectedSemester
      )
      .map((sem) => ({
        ...sem,
        courses: sem.courses.filter(
          (course) =>
            course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.category.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      }))
      .filter((sem) => sem.courses.length > 0);
  }, [semesters, selectedSemester, searchQuery]);

  return (
    <>
      <Head title="Kurikulum Teknik Perminyakan" />

      <div className="min-h-screen bg-slate-50">
        {/* Hero Header */}
        <section className="bg-slate-900 text-white py-14 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
              <Link href="/" className="hover:text-white">
                Beranda
              </Link>
              <span>/</span>
              <span className="text-amber-400">Kurikulum</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Kurikulum Program Studi Teknik Perminyakan
            </h1>
            <p className="text-slate-300 mt-3 max-w-2xl text-sm md:text-base leading-relaxed">
              Struktur mata kuliah dirancang untuk membekali mahasiswa dengan kompetensi
              eksplorasi, pemboran, teknik reservoir, produksi migas, keselamatan kerja (K3),
              serta transisi energi berkelanjutan.
            </p>

            {/* Ringkasan SKS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <p className="text-xs text-slate-400">Total Beban Studi</p>
                <p className="text-2xl font-bold text-amber-400 mt-1">
                  {summary?.total_sks ?? 0} SKS
                </p>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <p className="text-xs text-slate-400">Masa Studi Normal</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {summary?.total_semesters ?? 8} Semester
                </p>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <p className="text-xs text-slate-400">Gelar Lulusan</p>
                <p className="text-lg font-bold text-white mt-1">
                  {summary?.degree ?? 'Sarjana Teknik (S.T.)'}
                </p>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4">
                <p className="text-xs text-slate-400">Standar Kurikulum</p>
                <p className="text-sm font-semibold text-emerald-400 mt-1">
                  {summary?.accreditation ?? 'Berbasis OBE'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Konten Utama */}
        <section className="max-w-6xl mx-auto px-4 py-8">
          {semesters.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
              Data kurikulum belum tersedia. Silakan tambahkan mata kuliah melalui panel Admin.
            </div>
          ) : (
            <>
              {/* Filter Semester & Pencarian */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      selectedSemester === 'all'
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Semua Semester
                  </button>

                  {semesters.map((sem) => (
                    <button
                      key={sem.semester}
                      type="button"
                      onClick={() => setSelectedSemester(sem.semester)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        selectedSemester === sem.semester
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      Sem {sem.semester}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kode, mata kuliah, atau bidang..."
                  className="w-full md:w-72 rounded-lg border-slate-300 text-sm focus:border-slate-900 focus:ring-slate-900"
                />
              </div>

              {/* Daftar Tabel per Semester */}
              {filteredSemesters.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
                  Mata kuliah tidak ditemukan untuk kata kunci "{searchQuery}".
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredSemesters.map((sem) => (
                    <div
                      key={sem.semester}
                      className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
                    >
                      <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
                        <h2 className="font-bold text-base">Semester {sem.semester}</h2>
                        <span className="text-xs font-semibold bg-amber-500 text-slate-950 px-2.5 py-1 rounded-full">
                          {sem.total_sks} SKS
                        </span>
                      </div>

                      <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-500">
                              <th className="py-2.5 px-4">Kode</th>
                              <th className="py-2.5 px-4">Mata Kuliah</th>
                              <th className="py-2.5 px-4">Bidang</th>
                              <th className="py-2.5 px-4 text-center">SKS</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-sm">
                            {sem.courses.map((course) => (
                              <tr key={course.id} className="hover:bg-slate-50/80">
                                <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                                  {course.code}
                                </td>
                                <td className="py-3 px-4 font-medium text-slate-800">
                                  {course.name}
                                </td>
                                <td className="py-3 px-4 whitespace-nowrap">
                                  <span
                                    className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded border ${
                                      categoryBadgeColors[course.category] ??
                                      'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                  >
                                    {course.category}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-center font-semibold text-slate-700">
                                  {course.sks}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </>
  );
}