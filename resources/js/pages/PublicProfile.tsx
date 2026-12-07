import React, { useState } from 'react';

export default function PublicProfile({
  lecturers = [],
  alumni = [],
  laboratories = [],
  news = [],
}: any) {
  const [tab, setTab] = useState<'news' | 'labs' | 'lecturers' | 'alumni'>('news');

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex gap-2 mb-8">
        {[
          { id: 'news', label: 'Berita' },
          { id: 'labs', label: 'Laboratorium' },
          { id: 'lecturers', label: 'Dosen' },
          { id: 'alumni', label: 'Alumni' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as any)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              tab === item.id ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'news' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((item: any) => (
            <div key={item.id} className="bg-white rounded-xl border overflow-hidden shadow-sm">
              <img src={item.photo_url} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <span className="text-xs font-semibold text-indigo-600">{item.category}</span>
                <h3 className="font-bold text-lg text-slate-900 mt-1">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2">{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'labs' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {laboratories.map((lab: any) => (
            <div key={lab.id} className="bg-white rounded-xl border overflow-hidden shadow-sm">
              <img src={lab.photo_url} alt={lab.name} className="w-full h-48 object-cover" />
              <div className="p-5">
                <span className="text-xs font-mono text-slate-500">{lab.code}</span>
                <h3 className="font-bold text-lg text-slate-900">{lab.name}</h3>
                <p className="text-xs text-slate-500 mt-1">Kepala Lab: {lab.head_of_lab}</p>
                <p className="text-sm text-slate-600 mt-2">{lab.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'lecturers' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {lecturers.map((dosen: any) => (
            <div key={dosen.id} className="bg-white rounded-xl border overflow-hidden shadow-sm">
              <img src={dosen.photo_url} alt={dosen.name} className="w-full h-56 object-cover object-top" />
              <div className="p-4">
                <h3 className="font-bold text-slate-900">{dosen.name}</h3>
                <p className="text-xs text-indigo-600 font-medium mt-0.5">{dosen.expertise}</p>
                <p className="text-xs text-slate-500 mt-2">{dosen.bio}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'alumni' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {alumni.map((alum: any) => (
            <div key={alum.id} className="bg-white rounded-xl border overflow-hidden shadow-sm">
              <img src={alum.photo_url} alt={alum.name} className="w-full h-56 object-cover object-top" />
              <div className="p-4">
                <h3 className="font-bold text-slate-900">{alum.name}</h3>
                <p className="text-xs text-emerald-700 font-medium mt-0.5">
                  {alum.position} {alum.company ? `di ${alum.company}` : ''}
                </p>
                <p className="text-xs text-slate-500 mt-2">{alum.bio}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}