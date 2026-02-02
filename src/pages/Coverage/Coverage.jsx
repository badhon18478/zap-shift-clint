import React, { useRef, useState, useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import { Search, MapPin, Zap } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import { useLoaderData } from 'react-router';
import L from 'leaflet';

// Fix Leaflet marker icons (required for React Leaflet)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const CoverageMap = ({ serviceCenters, targetPosition }) => {
  const map = useMap();

  useEffect(() => {
    if (targetPosition) {
      map.flyTo(targetPosition, 14, { duration: 1.5 });
    }
  }, [targetPosition, map]);

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {serviceCenters.map((center, index) => (
        <Marker
          key={center.district || index}
          position={[center.latitude, center.longitude]}
        >
          <Popup className="max-w-xs p-0">
            <div className="p-6 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">
                    {center.district}
                  </h3>
                  <p className="text-emerald-600 font-semibold">
                    Service Active
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium mb-2">
                  Covered Areas:
                </p>
                <div className="flex flex-wrap gap-1">
                  {center.covered_area.slice(0, 3).map((area, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                  {center.covered_area.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{center.covered_area.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

const Coverage = () => {
  const position = [23.685, 90.3563];
  const serviceCenters = useLoaderData();
  const mapRef = useRef(null);
  const [searchValue, setSearchValue] = useState('');
  const [targetPosition, setTargetPosition] = useState(null);
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = e => {
    e.preventDefault();
    const location = searchValue.toLowerCase().trim();

    if (!location) return;

    const matches = serviceCenters.filter(c =>
      c.district.toLowerCase().includes(location)
    );

    setSearchResults(matches);

    if (matches.length > 0) {
      const coord = [matches[0].latitude, matches[0].longitude];
      setTargetPosition(coord);
      setTimeout(() => {
        if (mapRef.current) {
          mapRef.current.flyTo(coord, 14, { duration: 1.5 });
        }
      }, 100);
    }
  };

  const districtsCount = serviceCenters.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 text-white bg-gradient-to-r from-primary to-lime-500 rounded-full shadow-2xl mb-8">
            <MapPin className="w-5 h-5 mr-2" />
            <span className="font-semibold text-lg">Coverage Map</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-slate-700 bg-clip-text text-transparent mb-6 leading-tight">
            Available in {districtsCount} Districts
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our service coverage across Bangladesh. Search for your
            district to see nearby service centers.
          </p>
        </div>

        {/* Search & Results */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="group">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-lime-500 transition-colors duration-200" />
              <input
                type="search"
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                placeholder="Search districts (e.g., Dhaka, Chittagong...)"
                className="w-full pl-14 pr-12 py-5 text-lg bg-white/80 backdrop-blur-xl border-2 border-gray-100 hover:border-lime-200 focus:border-lime-500 rounded-2xl shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 font-medium"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-gradient-to-r from-lime-500 to-lime-600 hover:from-emerald-600 hover:to-teal-700 text-white p-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="mt-6 p-6 bg-white/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50">
              <p className="font-semibold text-gray-800 mb-3 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-emerald-500" />
                Found {searchResults.length}{' '}
                {searchResults.length === 1 ? 'match' : 'matches'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {searchResults.slice(0, 4).map(center => (
                  <button
                    key={center.district}
                    onClick={() => {
                      const coord = [center.latitude, center.longitude];
                      setTargetPosition(coord);
                      mapRef.current?.flyTo(coord, 14);
                    }}
                    className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 rounded-2xl border border-emerald-200 transition-all duration-200 hover:shadow-md text-left"
                  >
                    <h4 className="font-bold text-lg text-gray-900">
                      {center.district}
                    </h4>
                    <p className="text-sm text-emerald-700 mt-1">
                      {center.covered_area[0]}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Interactive Map */}
        <div className="relative">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-r from-emerald-500/20 to-teal-600/20 rounded-3xl blur-3xl -z-10 animate-pulse"></div>
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
            <div className="absolute top-6 left-6 z-[1000] bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl border z-50">
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-gray-800">
                  Live Coverage Map
                </span>
                <div className="w-px h-5 bg-gray-200"></div>
                <span className="text-emerald-600 font-semibold">
                  {districtsCount} locations
                </span>
              </div>
            </div>

            <MapContainer
              center={position}
              zoom={8}
              scrollWheelZoom={true}
              className="h-[700px] w-full"
              ref={mapRef}
            >
              <CoverageMap
                serviceCenters={serviceCenters}
                targetPosition={targetPosition}
              />
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Coverage;
