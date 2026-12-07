import React, { useState } from 'react';
import {
  AcademicPerson,
  Laboratory,
  NewsOrProgram,
} from '@/types/academic';
import {
  PersonCard,
  LaboratoryCard,
  NewsCard,
} from '@/components/AcademicCard';

interface Props {
  lecturers: AcademicPerson[];
  alumni: AcademicPerson[];
  laboratories: Laboratory[];
  news: NewsOrProgram[];
}

type TabKey = 'berita' | 'laboratorium' | 'dosen' | 'alumni';

export default function DepartmentProfile({
  lecturers = [],
  alumni = [],
  laboratories = [],
  news = [],
}: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>('berita');
  const [selectedLab, setSelectedLab] = useState<Laboratory | null>(null);
  const [selectedNews, setSelectedNews] = useState<NewsOrProgram | null>(null);

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: 'berita', label: 'Berita & Kegiatan', count: news.length },
    { key: 'laboratorium', label: 'Laboratorium', count: laboratories.length },
    { key: 'dosen', label: 'Dosen', count: lecturers.length },
    { key: 'alumni', label: 'Alumni', count: alumni.length },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header & Navigasi Tab */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Profil Akademik & Kegiatan
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Informasi dosen, fasilitas laboratorium, berita kegiatan, dan jaringan alumni.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === tab.key
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}{' '}
              <span className="ml-1 text-xs opacity-75">({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Konten Tab: BERITA & KEGIATAN */}
      {activeTab === 'berita' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.length > 0 ? (
            news.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                onSelectNews={setSelectedNews}
              />
            ))
          ) : (
            <EmptyState text="Belum ada berita atau kegiatan yang dipublikasikan." />
          )}
        </div>
      )}

      {/* Konten Tab: LABORATORIUM */}
      {activeTab === 'laboratorium' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {laboratories.length > 0 ? (
            laboratories.map((lab) => (
              <LaboratoryCard
                key={lab.id}
                lab={lab}
                onSelectLab={setSelectedLab}
              />
            ))
          ) : (
            <EmptyState text="Data laboratorium belum tersedia." />
          )}
        </div>
      )}

      {/* Konten Tab: DOSEN */}
      {activeTab === 'dosen' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {lecturers.length > 0 ? (
            lecturers.map((dosen) => (
              <PersonCard key={dosen.id} person={dosen} />
            ))
          ) : (
            <EmptyState text="Data dosen belum tersedia." />
          )}
        </div>
      )}

      {/* Konten Tab: ALUMNI */}
      {activeTab === 'alumni' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {alumni.length > 0 ? (
            alumni.map((alum) => (
              <PersonCard key={alum.id} person={alum} />
            ))
          ) : (
            <EmptyState text="Data alumni belum tersedia." />
          )}
        </div>
      )}

      {/* MODAL DETAIL LABORATORIUM + GALERI */}
      {selectedLab && (
        <DetailModal
          title={selectedLab.name}
          subtitle={selectedLab.head_of_lab ? `Kepala Lab: ${selectedLab.head_of_lab}` : undefined}
          onClose={() => setSelectedLab(null)}
        >
          {selectedLab.description && (
            <p className="text-slate-700 text-sm mb-4">{selectedLab.description}</p>
          )}
          {selectedLab.modules && (
            <div className="mb-4">
              <h4 className="font-semibold text-sm text-slate-900 mb-1">Modul Praktikum:</h4>
              <p className="text-sm text-slate-600 whitespace-pre-line">{selectedLab.modules}</p>
            </div>
          )}
          {selectedLab.safety_notes && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 mb-4">
              <strong>Catatan Keselamatan (K3):</strong> {selectedLab.safety_notes}
            </div>
          )}
          {selectedLab.galleries && selectedLab.galleries.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
              {selectedLab.galleries.map((photo) => (
                <figure key={photo.id} className="rounded-lg overflow-hidden border border-slate-200">
                  <img src={photo.url} alt={photo.caption || selectedLab.name} className="w-full h-32 object-cover" />
                  {photo.caption && (
                    <figcaption className="p-1.5 text-xs text-slate-600 bg-slate-50">{photo.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </DetailModal>
      )}

      {/* MODAL DETAIL BERITA / KEGIATAN + GALERI */}
      {selectedNews && (
        <DetailModal
          title={selectedNews.title}
          subtitle={selectedNews.category}
          onClose={() => setSelectedNews(null)}
        >
          <p className="text-slate-700 text-sm whitespace-pre-line mb-4">
            {selectedNews.detail}
          </p>
          {selectedNews.galleries && selectedNews.galleries.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
              {selectedNews.galleries.map((photo) => (
                <figure key={photo.id} className="rounded-lg overflow-hidden border border-slate-200">
                  <img src={photo.url} alt={photo.caption || selectedNews.title} className="w-full h-32 object-cover" />
                  {photo.caption && (
                    <figcaption className="p-1.5 text-xs text-slate-600 bg-slate-50">{photo.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </DetailModal>
      )}
    </div>
  );
}

/* Komponen Pendukung */
const EmptyState: React.FC<{ text: string }> = ({ text }) => (
  <div className="col-span-full text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm">
    {text}
  </div>
);

const DetailModal: React.FC<{
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, subtitle, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-xl">
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3 mb-4">
        <div>
          {subtitle && <span className="text-xs font-semibold text-indigo-600">{subtitle}</span>}
          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-slate-700 text-xl font-bold leading-none"
        >
          &times;
        </button>
      </div>
      {children}
    </div>
  </div>
);