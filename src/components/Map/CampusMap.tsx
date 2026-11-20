import React from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function CampusMap({ className = "h-[400px] w-full rounded-3xl" }: { className?: string }) {
  const position = { lat: 5.0933, lng: 7.5746 };

  if (!hasValidKey) {
    return (
      <div className={`${className} bg-gray-100 flex items-center justify-center border border-dashed border-gray-300 p-8 text-center`}>
        <div className="max-w-md">
          <h3 className="text-lg font-bold text-brand-text mb-4">Google Maps API Key Required</h3>
          <p className="text-sm text-brand-text/60 mb-6">
            To view the interactive map and get directions, please add your Google Maps API key to the environment variables.
          </p>
          <div className="text-left text-xs bg-white p-4 rounded-xl border border-gray-200">
            <p className="font-bold mb-2 uppercase tracking-widest text-[#4285F4]">Setup Instructions:</p>
            <ol className="list-decimal list-inside space-y-2 text-brand-text/80">
              <li>Open <strong>Settings</strong> (⚙️ gear icon, top-right)</li>
              <li>Select <strong>Secrets</strong></li>
              <li>Add <code>GOOGLE_MAPS_PLATFORM_KEY</code> as the secret name</li>
              <li>Paste your API key as the value</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={className + " overflow-hidden shadow-xl"}>
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={position}
          defaultZoom={15}
          mapId="UKANA_CAMPUS_MAP"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker position={position} title="Federal Polytechnic Ukana">
            <Pin background="#006838" glyphColor="#fff" borderColor="#004d2a" />
          </AdvancedMarker>
        </Map>
      </APIProvider>
    </div>
  );
}
