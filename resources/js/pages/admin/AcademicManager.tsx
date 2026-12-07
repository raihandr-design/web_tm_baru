import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';

/* --- INTERFACES --- */
interface Lecturer {
  id: number;
  name: string;
  nidn?: string | null;
  expertise?: string | null;
  bio?: string | null;
  photo_url: string;
}

interface Alumni {
  id: number;
  name: string;
  graduation_year?: string | null;
  company?: string | null;
  position?: string | null;
  bio?: string | null;
  photo_url: string;
}

interface Laboratory {
  id: number;
  code?: string | null;
  name: string;
  head_of_lab?: string | null;
  description?: string | null;
  modules?: string | null;
  safety_notes?: string | null;
  photo_url: string;
}

interface News {
  id: number;
  title: string;
  category: string;
  content: string;
  photo_url: string;
}

interface Props {
  lecturers: Lecturer[];
  alumni: Alumni[];
  laboratories: Laboratory[];
  news: News[];
}

type TabKey = 'news' | 'laboratories' | 'lecturers' | 'alumni';

export default function AcademicManager({
  lecturers = [],
  alumni = [],
  laboratories = [],
  news = [],
}: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>('news');
  const [preview, setPreview] = useState<string | null>(null);

  // 1. Form Berita
  const newsForm = useForm<{
    title: string;
    category: string;
    content: string;
    photo: File | null;
  }>({
    title: '',
    category: 'Kegiatan',
    content: '',
    photo: null,
  });

  // 2. Form Laboratorium
  const labForm = useForm<{
    code: string;
    name: string;
    head_of_lab: string;
    description: string;
    modules: string;
    safety_notes: string;
    photo: File | null;
  }>({
    code: '',
    name: '',
    head_of_lab: '',
    description: '',
    modules: '',
    safety_notes: '',
    photo: null,
  });

  // 3. Form Dosen
  const lecturerForm = useForm<{
    name: string;
    nidn: string;
    expertise: string;
    bio: string;
    photo: File | null;
  }>({
    name: '',
    nidn: '',
    expertise: '',
    bio: '',
    photo: null,
  });

  // 4. Form Alumni
  const alumniForm = useForm<{
    name: string;
    graduation_year: string;
    company: string;
    position: string;
    bio: string;
    photo: File | null;
  }>({
    name: '',
    graduation_year: '',
    company: '',
    position: '',
    bio: '',
    photo: null,
  });

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    setPreview(null);
  };

  const handlePhotoChange = (
    file: File | null,
    setter: (file: File | null) => void
  ) => {
    setter(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleDelete = (url: string) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return;
    router.delete(url, { preserveScroll: true });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        Kelola Data Dosen, Alumni, Laboratorium & Berita
      </h1>

      {/* Navigasi Tab */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-8">
        {[
          { key: 'news', label: `Berita (${news.length})` },
          { key: 'laboratories', label: `Laboratorium (${laboratories.length})` },
          { key: 'lecturers', label: `Dosen (${lecturers.length})` },
          { key: 'alumni', label: `Alumni (${alumni.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => handleTabChange(tab.key as TabKey)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === tab.key
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ================= TAB 1: BERITA ================= */}
      {activeTab === 'news' && (
        <div className="space-y-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              newsForm.post('/admin/news', {
                forceFormData: true,
                onSuccess: () => {
                  newsForm.reset();
                  setPreview(null);
                },
              });
            }}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
          >
            <h2 className="font-bold text-lg text-slate-800">Tambah Berita Baru</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Judul Berita
                </label>
                <input
                  type="text"
                  value={newsForm.data.title}
                  onChange={(e) => newsForm.setData('title', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                  required
                />
                {newsForm.errors.title && (
                  <p className="text-xs text-red-600 mt-1">{newsForm.errors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Kategori
                </label>
                <input
                  type="text"
                  value={newsForm.data.category}
                  onChange={(e) => newsForm.setData('category', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Isi Berita
              </label>
              <textarea
                rows={4}
                value={newsForm.data.content}
                onChange={(e) => newsForm.setData('content', e.target.value)}
                className="w-full rounded-lg border-slate-300 text-sm"
                required
              />
            </div>

            <PhotoInput
              preview={preview}
              error={newsForm.errors.photo}
              onChange={(file) =>
                handlePhotoChange(file, (f) => newsForm.setData('photo', f))
              }
            />

            <button
              type="submit"
              disabled={newsForm.processing}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg disabled:opacity-50"
            >
              {newsForm.processing ? 'Menyimpan...' : 'Simpan Berita'}
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <img
                  src={item.photo_url}
                  alt={item.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-indigo-600">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-slate-900 mt-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3">
                      {item.content}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(`/admin/news/${item.id}`)}
                    className="mt-4 text-xs text-red-600 hover:underline self-start"
                  >
                    Hapus Berita
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 2: LABORATORIUM ================= */}
      {activeTab === 'laboratories' && (
        <div className="space-y-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              labForm.post('/admin/laboratories', {
                forceFormData: true,
                onSuccess: () => {
                  labForm.reset();
                  setPreview(null);
                },
              });
            }}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
          >
            <h2 className="font-bold text-lg text-slate-800">
              Tambah Laboratorium Baru
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Kode Lab
                </label>
                <input
                  type="text"
                  value={labForm.data.code}
                  onChange={(e) => labForm.setData('code', e.target.value)}
                  placeholder="LAB-GEO"
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nama Laboratorium
                </label>
                <input
                  type="text"
                  value={labForm.data.name}
                  onChange={(e) => labForm.setData('name', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Kepala Lab
                </label>
                <input
                  type="text"
                  value={labForm.data.head_of_lab}
                  onChange={(e) => labForm.setData('head_of_lab', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Deskripsi
              </label>
              <textarea
                rows={3}
                value={labForm.data.description}
                onChange={(e) => labForm.setData('description', e.target.value)}
                className="w-full rounded-lg border-slate-300 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Modul Praktikum
                </label>
                <textarea
                  rows={3}
                  value={labForm.data.modules}
                  onChange={(e) => labForm.setData('modules', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Catatan Keselamatan (K3)
                </label>
                <textarea
                  rows={3}
                  value={labForm.data.safety_notes}
                  onChange={(e) => labForm.setData('safety_notes', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
            </div>

            <PhotoInput
              preview={preview}
              error={labForm.errors.photo}
              onChange={(file) =>
                handlePhotoChange(file, (f) => labForm.setData('photo', f))
              }
            />

            <button
              type="submit"
              disabled={labForm.processing}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg disabled:opacity-50"
            >
              {labForm.processing ? 'Menyimpan...' : 'Simpan Laboratorium'}
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {laboratories.map((lab) => (
              <div
                key={lab.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <img
                  src={lab.photo_url}
                  alt={lab.name}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-slate-500">
                      {lab.code}
                    </span>
                    <h3 className="font-bold text-slate-900">{lab.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Kepala Lab: {lab.head_of_lab || '-'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(`/admin/laboratories/${lab.id}`)}
                    className="mt-4 text-xs text-red-600 hover:underline self-start"
                  >
                    Hapus Lab
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 3: DOSEN ================= */}
      {activeTab === 'lecturers' && (
        <div className="space-y-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              lecturerForm.post('/admin/lecturers', {
                forceFormData: true,
                onSuccess: () => {
                  lecturerForm.reset();
                  setPreview(null);
                },
              });
            }}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
          >
            <h2 className="font-bold text-lg text-slate-800">Tambah Data Dosen</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nama & Gelar
                </label>
                <input
                  type="text"
                  value={lecturerForm.data.name}
                  onChange={(e) => lecturerForm.setData('name', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  NIDN
                </label>
                <input
                  type="text"
                  value={lecturerForm.data.nidn}
                  onChange={(e) => lecturerForm.setData('nidn', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Bidang Keahlian
                </label>
                <input
                  type="text"
                  value={lecturerForm.data.expertise}
                  onChange={(e) =>
                    lecturerForm.setData('expertise', e.target.value)
                  }
                  placeholder="Teknik Reservoir / Pemboran"
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Bio Singkat
              </label>
              <textarea
                rows={3}
                value={lecturerForm.data.bio}
                onChange={(e) => lecturerForm.setData('bio', e.target.value)}
                className="w-full rounded-lg border-slate-300 text-sm"
              />
            </div>

            <PhotoInput
              preview={preview}
              error={lecturerForm.errors.photo}
              onChange={(file) =>
                handlePhotoChange(file, (f) => lecturerForm.setData('photo', f))
              }
            />

            <button
              type="submit"
              disabled={lecturerForm.processing}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg disabled:opacity-50"
            >
              {lecturerForm.processing ? 'Menyimpan...' : 'Simpan Dosen'}
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {lecturers.map((dosen) => (
              <div
                key={dosen.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <img
                  src={dosen.photo_url}
                  alt={dosen.name}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-sm">{dosen.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {dosen.expertise || dosen.nidn}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleDelete(`/admin/lecturers/${dosen.id}`)}
                    className="mt-3 text-xs text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: ALUMNI ================= */}
      {activeTab === 'alumni' && (
        <div className="space-y-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alumniForm.post('/admin/alumni', {
                forceFormData: true,
                onSuccess: () => {
                  alumniForm.reset();
                  setPreview(null);
                },
              });
            }}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
          >
            <h2 className="font-bold text-lg text-slate-800">Tambah Data Alumni</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={alumniForm.data.name}
                  onChange={(e) => alumniForm.setData('name', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Tahun Lulus / Angkatan
                </label>
                <input
                  type="text"
                  value={alumniForm.data.graduation_year}
                  onChange={(e) =>
                    alumniForm.setData('graduation_year', e.target.value)
                  }
                  placeholder="2022"
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Perusahaan / Instansi
                </label>
                <input
                  type="text"
                  value={alumniForm.data.company}
                  onChange={(e) => alumniForm.setData('company', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Jabatan / Posisi
                </label>
                <input
                  type="text"
                  value={alumniForm.data.position}
                  onChange={(e) => alumniForm.setData('position', e.target.value)}
                  className="w-full rounded-lg border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Testimoni / Bio
              </label>
              <textarea
                rows={3}
                value={alumniForm.data.bio}
                onChange={(e) => alumniForm.setData('bio', e.target.value)}
                className="w-full rounded-lg border-slate-300 text-sm"
              />
            </div>

            <PhotoInput
              preview={preview}
              error={alumniForm.errors.photo}
              onChange={(file) =>
                handlePhotoChange(file, (f) => alumniForm.setData('photo', f))
              }
            />

            <button
              type="submit"
              disabled={alumniForm.processing}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg disabled:opacity-50"
            >
              {alumniForm.processing ? 'Menyimpan...' : 'Simpan Alumni'}
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {alumni.map((alum) => (
              <div
                key={alum.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <img
                  src={alum.photo_url}
                  alt={alum.name}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-sm">{alum.name}</h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {alum.position} {alum.company ? `• ${alum.company}` : ''}
                  </p>
                  {alum.graduation_year && (
                    <span className="inline-block text-[11px] text-slate-400 mt-1">
                      Lulusan {alum.graduation_year}
                    </span>
                  )}
                  <div>
                    <button
                      type="button"
                      onClick={() => handleDelete(`/admin/alumni/${alum.id}`)}
                      className="mt-3 text-xs text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* Komponen Reusable Input Foto + Preview */
const PhotoInput: React.FC<{
  preview: string | null;
  error?: string;
  onChange: (file: File | null) => void;
}> = ({ preview, error, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-1">
      Unggah Foto (JPG, PNG, WEBP — Maks 2MB)
    </label>
    <input
      type="file"
      accept="image/*"
      onChange={(e) => onChange(e.target.files?.[0] || null)}
      className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-slate-900 file:text-white hover:file:bg-slate-800"
    />
    {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    {preview && (
      <img
        src={preview}
        alt="Preview"
        className="mt-3 w-36 h-36 object-cover rounded-lg border border-slate-200"
      />
    )}
  </div>
);