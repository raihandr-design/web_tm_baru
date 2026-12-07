export interface GalleryPhoto {
  id: number;
  url: string;
  caption?: string | null;
  is_cover: boolean;
}

export interface AcademicPerson {
  id: number;
  role: 'lecturer' | 'alumni';
  name: string;
  title_or_company?: string | null; // Jabatan/NIDN (Dosen) atau Perusahaan/Angkatan (Alumni)
  bio?: string | null;
  photo_url: string;
}

export interface Laboratory {
  id: number;
  code?: string | null;
  name: string;
  description?: string | null;
  head_of_lab?: string | null;
  modules?: string | null;
  safety_notes?: string | null;
  cover_url: string;
  galleries?: GalleryPhoto[];
}

export interface NewsOrProgram {
  id: number;
  title: string;
  category: string;
  detail: string;
  published_at?: string;
  cover_url: string;
  galleries?: GalleryPhoto[];
}