// Mock-Daten für Entwicklung ohne WordPress Backend

import type { Pensum, MeinPensum, Bewerbung, ApiResponse } from "@/types";

export const mockOffenePensen: Pensum[] = [
  {
    id: 1,
    title: "Homeschooling",
    date: "2025-01-17T08:00:00",
    published_ago: "5 Stunden ago",
    pensum_nummer: "SD1227.L1",
    plz: "8047",
    ort: "Zürich",
    kanton: "ZH",
    schulstufe: "5. Klasse Primar",
    faecher: ["Mathematik", "Deutsch"],
    anzahl_lektionen: 24,
    dauer_pro_lektion: 90,
    verfuegbarkeit: "Mo und Fr: 14:00 – 17:00",
    preis_pro_90min: 55,
    bewerbungen_count: 0,
  },
  {
    id: 2,
    title: "Mathematik Nachhilfe",
    date: "2025-01-17T07:00:00",
    published_ago: "6 Stunden ago",
    pensum_nummer: "SB694.L1",
    plz: "8702",
    ort: "Zollikon",
    kanton: "ZH",
    schulstufe: "5. Klasse Primar",
    faecher: ["Mathematik"],
    anzahl_lektionen: 25,
    dauer_pro_lektion: 90,
    verfuegbarkeit: "(1. Prio) Mo: ab 16:00; (2. Prio) Di: ab 17:00; (3. Prio) Wochenende",
    preis_pro_90min: 55,
    bewerbungen_count: 0,
  },
  {
    id: 3,
    title: "Deutsch & Englisch Nachhilfe",
    date: "2025-01-17T06:00:00",
    published_ago: "7 Stunden ago",
    pensum_nummer: "SC123.L1",
    plz: "8001",
    ort: "Zürich",
    kanton: "ZH",
    schulstufe: "1. Sek",
    faecher: ["Deutsch", "Englisch"],
    anzahl_lektionen: 20,
    dauer_pro_lektion: 60,
    verfuegbarkeit: "Di und Do: 16:00 – 18:00",
    preis_pro_90min: 60,
    bewerbungen_count: 3,
  },
];

export const mockMeinePensen: MeinPensum[] = [
  {
    id: 101,
    pensum_nummer: "LM1856.L1",
    title: "LIAM1867 für Liam",
    status: "aktiv",
    adresse: "Mühlestrasse 19A",
    plz: "8623",
    ort: "Wetzikon",
  },
  {
    id: 102,
    pensum_nummer: "LIAM1998.L1",
    title: "Mathe Nachhilfe für Mattia für Mattia",
    status: "aktiv",
    adresse: "Mühlestrasse 19A",
    plz: "8623",
    ort: "Wetzikon",
  },
];

export const mockBewerbungen: Bewerbung[] = [
  {
    id: 201,
    status: "offen",
    created: "2025-01-15T10:00:00",
    created_formatted: "15.01.2025",
    pensum: {
      id: 1,
      title: "Homeschooling",
      pensum_nummer: "SD1227.L1",
      plz: "8047",
      ort: "Zürich",
    },
  },
  {
    id: 202,
    status: "akzeptiert",
    created: "2025-01-10T14:00:00",
    created_formatted: "10.01.2025",
    pensum: {
      id: 2,
      title: "Mathematik Nachhilfe",
      pensum_nummer: "SB694.L1",
      plz: "8702",
      ort: "Zollikon",
    },
  },
];

// Mock API Funktionen
export async function getMockOffenePensen(): Promise<ApiResponse<Pensum>> {
  // Simuliere Netzwerk-Delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    data: mockOffenePensen,
    total: mockOffenePensen.length,
    pages: 1,
    page: 1,
  };
}

export async function getMockMeinePensen(): Promise<ApiResponse<MeinPensum>> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    data: mockMeinePensen,
    total: mockMeinePensen.length,
  };
}

export async function getMockBewerbungen(): Promise<ApiResponse<Bewerbung>> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    data: mockBewerbungen,
    total: mockBewerbungen.length,
  };
}
