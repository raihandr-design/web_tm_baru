import React from 'react';
import { AcademicPerson, Laboratory, NewsOrProgram } from '@/types/academic';

/* 1. KARTU DOSEN & ALUMNI */
export const PersonCard: React.FC<{ person: AcademicPerson }> = ({ person }) => {
  const isLecturer = person.role === 'lecturer';

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
        <img
          src={person.photo_url}
          alt={person.name}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <span
          className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2 ${
            isLecturer
              ? 'bg-blue-50 text-blue-700'
              : 'bg-emerald-50 text-emerald-700'
          }`}
        >
          {isLecturer ? 'Dosen' : 'Alumni'}
        </span>
        <h3 className="font-bold text-slate-900 text-lg leading-snug">
          {person.name}
        </h3>
        {person.title_or_company && (
          <p className="text-sm font-medium text-slate-600 mt-0.5">
            {person.title_or_company}
          </p>
        )}
        {person.bio && (
          <p className="text-sm text-slate-500 mt-2 line-clamp-3">
            {person.bio}
          </p>
        )}
      </div>
    </div>
  );
};

/* 2. KARTU LABORATORIUM (DENGAN MODAL GALERI) */
export const LaboratoryCard: React.FC<{
  lab: Laboratory;
  onSelectLab: (lab: Laboratory) => void;
}> = ({ lab, onSelectLab }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
      <div className="relative h-48 bg-slate-100">
        <img
          src={lab.cover_url}
          alt={lab.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {lab.code && (
          <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs font-mono px-2.5 py-1 rounded">
            {lab.code}
          </span>
        )}
        {lab.galleries && lab.galleries.length > 1 && (
          <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
            +{lab.galleries.length} Foto
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-slate-900 text-lg">{lab.name}</h3>
          {lab.head_of_lab && (
            <p className="text-xs text-slate-500 mt-1">
              Kepala Lab: <span className="font-medium text-slate-700">{lab.head_of_lab}</span>
            </p>
          )}
          {lab.description && (
            <p className="text-sm text-slate-600 mt-3 line-clamp-3">
              {lab.description}
            </p>
          )}
          {lab.safety_notes && (
            <div className="mt-3 p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
              <strong>K3 / Safety:</strong> {lab.safety_notes}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectLab(lab)}
          className="mt-4 w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition"
        >
          Lihat Modul & Galeri
        </button>
      </div>
    </div>
  );
};

/* 3. KARTU BERITA / KEGIATAN */
export const NewsCard: React.FC<{
  item: NewsOrProgram;
  onSelectNews: (item: NewsOrProgram) => void;
}> = ({ item, onSelectNews }) => {
  return (
    <article
      onClick={() => onSelectNews(item)}
      className="cursor-pointer group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition"
    >
      <div className="h-48 bg-slate-100 overflow-hidden">
        <img
          src={item.cover_url}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2 text-xs mb-2">
          <span className="font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
            {item.category}
          </span>
          {item.published_at && (
            <span className="text-slate-400">{item.published_at}</span>
          )}
        </div>
        <h3 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition line-clamp-2">
          {item.title}
        </h3>
        <p className="text-sm text-slate-600 mt-2 line-clamp-3">
          {item.detail}
        </p>
      </div>
    </article>
  );
};