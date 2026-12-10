import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { BRANCHES, DISTRICT_LIST } from '@/data/branches';
import { Compass, Navigation, RotateCcw } from 'lucide-react';

export interface TamilNaduMapProps {
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
  onOpenEnquiry: (courseName?: string, centerName?: string) => void;
}

interface RealHubCoord {
  id: string;
  label: string;
  sublabel: string;
  district: string;
  lat: number;
  lng: number;
  isPrimary?: boolean;
}

const REAL_TN_HUBS: RealHubCoord[] = [
  { id: 'chennai', label: 'Chennai', sublabel: 'Metro Hub', district: 'Chennai', lat: 13.0827, lng: 80.2707 },
  { id: 'vellore', label: 'Vellore', sublabel: 'North Hub', district: 'Vellore', lat: 12.9165, lng: 79.1325 },
  { id: 'salem', label: 'Salem', sublabel: 'Central Hub', district: 'Salem', lat: 11.6643, lng: 78.1460 },
  { id: 'erode', label: 'Erode', sublabel: 'Kongu Hub', district: 'Erode', lat: 11.3410, lng: 77.7172 },
  { id: 'coimbatore', label: 'Coimbatore', sublabel: 'West Hub', district: 'Coimbatore', lat: 11.0168, lng: 76.9558 },
  { id: 'trichy', label: 'Tiruchirappalli', sublabel: 'Delta Hub', district: 'Tiruchirappalli', lat: 10.7905, lng: 78.7047 },
  { id: 'thanjavur', label: 'Thanjavur', sublabel: 'Residential Campus', district: 'Thanjavur', lat: 10.7870, lng: 79.1378 },
  { id: 'madurai', label: 'Madurai', sublabel: 'South Hub', district: 'Madurai', lat: 9.9252, lng: 78.1198 },
  { id: 'tenkasi', label: 'Tenkasi HQ', sublabel: 'Head Office & Hostel', district: 'Tenkasi', lat: 8.9590, lng: 77.3152, isPrimary: true },
  { id: 'tirunelveli', label: 'Tirunelveli', sublabel: 'South Hub', district: 'Tirunelveli', lat: 8.7139, lng: 77.7567 },
];

const DEFAULT_CENTER: [number, number] = [10.85, 78.55];
const DEFAULT_ZOOM = 7;

export const TamilNaduMap: React.FC<TamilNaduMapProps> = ({
  selectedDistrict,
  onSelectDistrict,
  onOpenEnquiry,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [activeHubId, setActiveHubId] = useState<string>('tenkasi');

  const activeHub = useMemo(() => {
    if (selectedDistrict !== 'All Districts') {
      const match = REAL_TN_HUBS.find(
        (hub) => hub.district.toLowerCase() === selectedDistrict.toLowerCase()
      );
      if (match) return match;
    }
    return REAL_TN_HUBS.find((hub) => hub.id === activeHubId) || REAL_TN_HUBS[8];
  }, [activeHubId, selectedDistrict]);

  const matchedBranch = useMemo(() => {
    const byDistrict = BRANCHES.find(
      (b) => b.district.toLowerCase() === activeHub.district.toLowerCase()
    );
    return byDistrict || BRANCHES[0];
  }, [activeHub]);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    // Standard OpenStreetMap tiles (no API key required)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    L.control.zoom({ position: 'topright' }).addTo(map);

    REAL_TN_HUBS.forEach((hub) => {
      const pinHtml = `
        <div style="display:flex;align-items:center;gap:5px;transform:translate(-10px,-10px);">
          <span style="
            width:18px;height:18px;border-radius:9999px;
            background:${hub.isPrimary ? '#E31B23' : '#0B2358'};
            border:2.5px solid #FFFFFF;
            box-shadow:0 3px 8px rgba(11,35,88,0.35);
            display:inline-block;flex-shrink:0;
          "></span>
          <span style="
            background:#FFFFFF;color:#0B2358;
            font-weight:800;font-size:11px;line-height:1;
            padding:4px 8px;border-radius:9999px;
            border:1px solid #CBD5E1;
            box-shadow:0 2px 6px rgba(15,23,42,0.12);
            white-space:nowrap;
          ">${hub.label}</span>
        </div>
      `;

      const icon = L.divIcon({
        html: pinHtml,
        className: 'taf-custom-map-pin',
        iconSize: [24, 24],
        iconAnchor: [10, 10],
      });

      const marker = L.marker([hub.lat, hub.lng], { icon }).addTo(map);
      marker.on('click', () => {
        setActiveHubId(hub.id);
        map.flyTo([hub.lat, hub.lng], 9, { duration: 0.8 });
        if (DISTRICT_LIST.includes(hub.district)) {
          onSelectDistrict(hub.district);
        }
      });
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [onSelectDistrict]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (selectedDistrict === 'All Districts') {
      map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 0.7 });
      return;
    }

    const hub = REAL_TN_HUBS.find(
      (h) => h.district.toLowerCase() === selectedDistrict.toLowerCase()
    );
    if (hub) {
      setActiveHubId(hub.id);
      map.flyTo([hub.lat, hub.lng], 9, { duration: 0.8 });
    }
  }, [selectedDistrict]);

  const handleResetView = () => {
    setActiveHubId('tenkasi');
    onSelectDistrict('All Districts');
    mapInstanceRef.current?.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 0.7 });
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#D7E3F0] bg-[#E8F1FA] shadow-sm min-h-[460px] sm:min-h-[500px] flex flex-col justify-between">
      <div
        ref={mapContainerRef}
        className="absolute inset-0 z-0 w-full h-full"
        aria-label="Real interactive map of Tamil Nadu TAF IAS Academy centers"
      />

      <div className="relative z-10 p-4 flex items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-[#C8DCF0] text-[#0B2358] text-xs font-extrabold shadow-sm">
          <Compass className="w-3.5 h-3.5 text-[#174A9C]" />
          <span>Live Tamil Nadu Map • Click Any City Pin</span>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-blue-50 border border-[#C8DCF0] text-[#0B2358] text-xs font-bold shadow-sm transition-colors cursor-pointer mr-10"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {matchedBranch && (
        <div className="relative z-10 m-3.5 sm:m-4 rounded-2xl bg-[#0B2358]/95 backdrop-blur-xs text-white p-3.5 sm:p-4 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#1E3A8A]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#FFDE59]">
              <Navigation className="w-3 h-3 shrink-0" />
              <span>
                {activeHub.label} • {activeHub.sublabel}
              </span>
            </div>
            <div className="text-xs sm:text-sm font-bold truncate mt-0.5">
              {matchedBranch.name}
            </div>
            <div className="text-[11px] text-blue-100/85 truncate">
              {matchedBranch.address}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenEnquiry(undefined, matchedBranch.name)}
            className="px-3.5 py-2 rounded-xl bg-[#FFDE59] hover:bg-amber-300 text-[#0B2358] text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer shrink-0"
          >
            Enquire Now
          </button>
        </div>
      )}
    </div>
  );
};