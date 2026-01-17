// WordPress API Types

export interface Pensum {
  id: number;
  title: string;
  date: string;
  published_ago: string;
  pensum_nummer: string;
  plz: string;
  ort: string;
  kanton: string;
  schulstufe: string;
  faecher: string[];
  anzahl_lektionen: number;
  dauer_pro_lektion: number;
  verfuegbarkeit: string;
  preis_pro_90min: number;
  bewerbungen_count: number;
}

export interface MeinPensum {
  id: number;
  pensum_nummer: string;
  title: string;
  status: "aktiv" | "inaktiv" | "beendet";
  adresse: string;
  plz: string;
  ort: string;
}

export interface Bewerbung {
  id: number;
  status: "offen" | "akzeptiert" | "abgelehnt" | "zurueckgezogen";
  created: string;
  created_formatted: string;
  pensum: {
    id: number;
    title: string;
    pensum_nummer: string;
    plz: string;
    ort: string;
  } | null;
}

export interface ApiResponse<T> {
  data: T[];
  total: number;
  pages?: number;
  page?: number;
}

export interface PensenFilter {
  kanton?: string;
  schulstufe?: string;
  fach?: string;
  page?: number;
  per_page?: number;
}
