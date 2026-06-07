import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Calendar, Gauge, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Vehicle } from '../types/vehicle';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard = React.memo(({ vehicle }: VehicleCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let interval: number | undefined;
    if (isHovered && vehicle.images.length > 1) {
      interval = window.setInterval(() => {
        setCurrentImageIndex((prev) => (prev === vehicle.images.length - 1 ? 0 : prev + 1));
      }, 2000);
    } else {
      setCurrentImageIndex(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isHovered, vehicle.images.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? vehicle.images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === vehicle.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div 
      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/vehicle/${vehicle.id}`} className="block relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={vehicle.images[currentImageIndex]}
          alt={vehicle.title}
          className="w-full h-full object-cover transition-opacity duration-500"
        />
        
        {/* Carousel Indicators */}
        {vehicle.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {vehicle.images.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex ? 'bg-white scale-125' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Carousel Controls (visible on hover) */}
        {vehicle.images.length > 1 && (
          <>
            <button 
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider z-10">
          {vehicle.dealerType} {vehicle.condition}
        </div>
        <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition-colors z-10">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
        </button>
      </Link>

      <div className="p-5 flex flex-col gap-4">
        <div>
          <Link to={`/vehicle/${vehicle.id}`} className="text-lg font-bold leading-tight hover:text-blue-600 transition-colors line-clamp-2 min-h-[3rem]">
            {vehicle.title}
          </Link>
          <div className="text-2xl font-black mt-2 text-blue-900">
            ${vehicle.price.toLocaleString()}
            <span className="text-sm font-normal text-gray-500 ml-1">Drive away</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600/50" />
            <span className="font-medium">{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-blue-600/50" />
            <span className="font-medium">{vehicle.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <MapPin className="w-4 h-4 text-blue-600/50" />
            <span className="font-medium">{vehicle.location}, {vehicle.state}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[10px] font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded uppercase tracking-wider">
            {vehicle.category}
          </span>
          <Link 
            to={`/vehicle/${vehicle.id}`}
            className="text-sm font-black text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1"
          >
            Details <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
});

VehicleCard.displayName = 'VehicleCard';

export default VehicleCard;
