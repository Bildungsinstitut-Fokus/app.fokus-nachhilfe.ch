"use client";

import type { Pensum } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PensumCardProps {
  pensum: Pensum;
  onMehrInfos?: (pensum: Pensum) => void;
}

export function PensumCard({ pensum, onMehrInfos }: PensumCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <span className="text-sm text-gray-500">
          Veröffentlicht: {pensum.published_ago}
        </span>
        <Badge variant={pensum.bewerbungen_count > 0 ? "warning" : "info"}>
          {pensum.bewerbungen_count} Bewerbungen
        </Badge>
      </div>

      {/* Title & Location */}
      <h3 className="text-xl font-semibold text-gray-900 mb-1">
        {pensum.title}
      </h3>
      <p className="text-gray-600 mb-4">
        {pensum.plz} {pensum.ort} ({pensum.pensum_nummer})
      </p>

      {/* Details */}
      <div className="flex flex-wrap gap-3 mb-4">
        <span className="inline-flex items-center gap-1.5 text-sm text-gray-700">
          <SchoolIcon className="w-4 h-4" />
          {pensum.schulstufe}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm text-gray-700">
          <ClockIcon className="w-4 h-4" />
          {pensum.anzahl_lektionen} Mal {pensum.dauer_pro_lektion} Minuten
        </span>
      </div>

      {/* Verfügbarkeit */}
      <div className="flex items-start gap-1.5 text-sm text-gray-700 mb-6">
        <CalendarIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
        <span>{pensum.verfuegbarkeit}</span>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <Button
          variant="primary"
          onClick={() => onMehrInfos?.(pensum)}
        >
          Mehr Infos
        </Button>
        <div className="text-right">
          <span className="text-2xl font-bold text-gray-900">
            {pensum.preis_pro_90min} CHF
          </span>
          <p className="text-sm text-gray-500">pro 90 Minuten</p>
        </div>
      </div>
    </div>
  );
}

// Icons
function SchoolIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}
