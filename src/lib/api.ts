import type {
  Pensum,
  MeinPensum,
  Bewerbung,
  ApiResponse,
  PensenFilter,
} from "@/types";

const WP_API_URL =
  process.env.NEXT_PUBLIC_WP_API_URL || "https://fokus-nachhilfe.ch/wp-json";

interface FetchOptions extends RequestInit {
  token?: string;
}

async function wpFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${WP_API_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response.json();
}

// ============================================================
// Offene Pensen
// ============================================================

export async function getOffenePensen(
  filters?: PensenFilter
): Promise<ApiResponse<Pensum>> {
  const params = new URLSearchParams();

  if (filters?.kanton) params.set("kanton", filters.kanton);
  if (filters?.schulstufe) params.set("schulstufe", filters.schulstufe);
  if (filters?.fach) params.set("fach", filters.fach);
  if (filters?.page) params.set("page", String(filters.page));
  if (filters?.per_page) params.set("per_page", String(filters.per_page));

  const queryString = params.toString();
  const endpoint = `/fokus/v1/offene-pensen${queryString ? `?${queryString}` : ""}`;

  return wpFetch<ApiResponse<Pensum>>(endpoint);
}

// ============================================================
// Meine Pensen (authentifiziert)
// ============================================================

export async function getMeinePensen(
  token: string,
  status?: string
): Promise<ApiResponse<MeinPensum>> {
  const params = new URLSearchParams();
  if (status) params.set("status", status);

  const queryString = params.toString();
  const endpoint = `/fokus/v1/meine-pensen${queryString ? `?${queryString}` : ""}`;

  return wpFetch<ApiResponse<MeinPensum>>(endpoint, { token });
}

// ============================================================
// Meine Bewerbungen (authentifiziert)
// ============================================================

export async function getMeineBewerbungen(
  token: string,
  status?: string
): Promise<ApiResponse<Bewerbung>> {
  const params = new URLSearchParams();
  if (status) params.set("status", status);

  const queryString = params.toString();
  const endpoint = `/fokus/v1/meine-bewerbungen${queryString ? `?${queryString}` : ""}`;

  return wpFetch<ApiResponse<Bewerbung>>(endpoint, { token });
}

// ============================================================
// Bewerbung erstellen (authentifiziert)
// ============================================================

export async function createBewerbung(
  token: string,
  data: {
    pensum_id: number;
    verfuegbarkeit?: string;
    motivation?: string;
  }
): Promise<{ success: boolean; id: number; message: string }> {
  return wpFetch("/fokus/v1/bewerbung", {
    method: "POST",
    token,
    body: JSON.stringify(data),
  });
}
