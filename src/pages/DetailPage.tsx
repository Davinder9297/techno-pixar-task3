import React, { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/redux';
import type { Vehicle } from '../types/vehicle';
import { 
  ChevronLeft, 
  MapPin, 
  Calendar, 
  Gauge, 
  Settings, 
  Zap,
  Share2,
  Heart
} from 'lucide-react';
import ContactForm from '../components/ContactForm';
import Lightbox from '../components/Lightbox';

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const vehicles = useAppSelector((state) => state.listings.vehicles);
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'specs'>('overview');
  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({ open: false, index: 0 });
  
  const vehicle = useMemo(() => 
    vehicles.find(v => v.id === id), 
  [vehicles, id]);

  if (!vehicle) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Vehicle not found</h2>
        <Link to="/" className="text-blue-600 hover:underline font-bold">Return to listings</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Lightbox */}
      {lightbox.open && (
        <Lightbox 
          images={vehicle.images} 
          initialIndex={lightbox.index} 
          onClose={() => setLightbox({ open: false, index: 0 })} 
        />
      )}

      {/* Breadcrumbs & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-1 text-sm font-bold text-blue-600 hover:underline">
          <ChevronLeft className="w-4 h-4" />
          Show more items like this
        </Link>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-red-500 transition-colors">
            <Heart className="w-4 h-4" /> Save
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Media & Details */}
        <div className="lg:col-span-2 flex flex-col gap-6 md:gap-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-black mb-2 text-gray-900">{vehicle.title}</h1>
            <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-blue-600" /> {vehicle.location}, {vehicle.state}</span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-black uppercase tracking-wider">{vehicle.dealerType} {vehicle.condition}</span>
            </div>
          </div>

          {/* Image Gallery (Responsive) */}
          <div className="grid grid-cols-4 grid-rows-2 gap-2 aspect-[4/3] md:aspect-[16/9]">
            <div 
              className="col-span-4 md:col-span-3 row-span-1 md:row-span-2 rounded-xl overflow-hidden shadow-sm cursor-pointer group"
              onClick={() => setLightbox({ open: true, index: 0 })}
            >
              <img src={vehicle.images[0]} alt={vehicle.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div 
              className="hidden md:block col-span-1 row-span-1 rounded-xl overflow-hidden shadow-sm cursor-pointer group"
              onClick={() => setLightbox({ open: true, index: 1 })}
            >
              <img src={vehicle.images[1] || vehicle.images[0]} alt={vehicle.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div 
              className="hidden md:block col-span-1 row-span-1 rounded-xl overflow-hidden relative shadow-sm cursor-pointer group"
              onClick={() => setLightbox({ open: true, index: Math.min(2, vehicle.images.length - 1) })}
            >
              <img src={vehicle.images[2] || vehicle.images[0]} alt={vehicle.title} className="w-full h-full object-cover blur-[1px] group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-black text-lg group-hover:bg-black/20 transition-colors">
                +{vehicle.images.length}
              </div>
            </div>
          </div>

          {/* Key Stats (Grid for mobile) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
            <StatCard icon={<Calendar />} label="Year" value={vehicle.year.toString()} />
            <StatCard icon={<Settings />} label="Trans" value={vehicle.transmission} />
            <StatCard icon={<Zap />} label="Power" value={vehicle.power || 'N/A'} />
            <StatCard icon={<Gauge />} label="Odometer" value={`${vehicle.mileage.toLocaleString()} km`} />
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-lg md:text-xl font-bold mb-4 text-gray-900">Comments from the dealer</h2>
            <p className="text-gray-700 leading-relaxed text-sm md:text-base">
              {vehicle.description}
            </p>
            <button className="text-blue-600 font-bold mt-4 hover:underline text-sm">Show more</button>
          </div>

          {/* Tabs Section */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
              <TabButton 
                active={activeTab === 'overview'} 
                onClick={() => setActiveTab('overview')}
                label="Overview"
              />
              <TabButton 
                active={activeTab === 'features'} 
                onClick={() => setActiveTab('features')}
                label="Features"
              />
              <TabButton 
                active={activeTab === 'specs'} 
                onClick={() => setActiveTab('specs')}
                label="Specifications"
              />
            </div>
            <div className="p-6 md:p-8">
              {activeTab === 'overview' && (
                <div>
                  <h3 className="text-lg font-bold mb-6 text-gray-900">Vehicle details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-12">
                    {Object.entries(vehicle.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-3 border-b border-gray-50 last:border-0">
                        <span className="text-sm text-gray-500 font-medium">{key}</span>
                        <span className="text-sm font-bold text-gray-900">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === 'features' && (
                <div>
                  <h3 className="text-lg font-bold mb-6 text-gray-900">Features & Accessories</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {vehicle.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === 'specs' && (
                <div>
                  <h3 className="text-lg font-bold mb-6 text-gray-900">Full Specifications</h3>
                  <div className="space-y-4">
                    <SpecSection title="Engine & Drivetrain" specs={{
                      'Fuel Type': vehicle.fuelType,
                      'Engine Size': vehicle.engineSize || 'N/A',
                      'Power': vehicle.power || 'N/A',
                      'Transmission': vehicle.transmission
                    }} />
                    <SpecSection title="Dimensions & Weights" specs={{
                      'Category': vehicle.category,
                      'Body': vehicle.specs['Body Type'] || 'N/A'
                    }} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Contact */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 sticky top-24 shadow-sm">
            <div className="mb-6 md:mb-8">
              <div className="text-3xl md:text-4xl font-black text-gray-900">
                ${vehicle.price.toLocaleString()}
                <span className="text-sm font-normal text-gray-500 ml-2">Drive away</span>
              </div>
              <button className="text-blue-600 text-sm font-bold mt-2 hover:underline">See how much you can borrow</button>
            </div>

            <div className="flex flex-col gap-6">
              <h3 className="text-lg font-bold text-gray-900">Get in touch with the dealer</h3>
              <ContactForm />
              
              <div className="pt-6 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-500 mb-1 font-bold uppercase tracking-wider">Call the dealer</p>
                <p className="text-xl md:text-2xl font-black text-blue-900 hover:text-blue-700 transition-colors cursor-pointer">(07) 3067 7686</p>
                <p className="text-[10px] text-gray-400 mt-2 uppercase font-bold tracking-widest">Item code: {vehicle.id}9431</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) => (
  <button 
    onClick={onClick}
    className={`px-6 md:px-8 py-4 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
      active 
        ? 'border-blue-600 text-blue-600' 
        : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200'
    }`}
  >
    {label}
  </button>
);

const SpecSection = ({ title, specs }: { title: string, specs: Record<string, string> }) => (
  <div className="mb-6 last:mb-0">
    <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider mb-3 bg-gray-50 px-3 py-1 rounded">{title}</h4>
    <div className="grid grid-cols-1 gap-2 px-1">
      {Object.entries(specs).map(([key, value]) => (
        <div key={key} className="flex justify-between py-1 text-sm border-b border-gray-50">
          <span className="text-gray-500">{key}</span>
          <span className="font-bold text-gray-800">{value}</span>
        </div>
      ))}
    </div>
  </div>
);

const StatCard = ({ icon, label, value }: { icon: ReactNode, label: string, value: string }) => (
  <div className="bg-white p-3 md:p-4 rounded-xl border border-gray-200 flex flex-col items-center text-center gap-1 shadow-sm hover:border-blue-100 transition-colors">
    <div className="text-blue-600 w-5 h-5 md:w-6 md:h-6 mb-1">{icon}</div>
    <span className="text-[9px] md:text-[10px] uppercase font-black text-gray-400 tracking-wider">{label}</span>
    <span className="text-xs md:text-sm font-black text-gray-900 truncate w-full px-1">{value}</span>
  </div>
);

export default DetailPage;
