import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Calendar, Gauge } from 'lucide-react';
import type { Vehicle } from '../types/vehicle';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard = React.memo(({ vehicle }: VehicleCardProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group">
      <Link to={`/vehicle/${vehicle.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img
          src={vehicle.images[0]}
          alt={vehicle.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
          {vehicle.dealerType} {vehicle.condition}
        </div>
        <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition-colors">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
        </button>
      </Link>

      <div className="p-5 flex flex-col gap-4">
        <div>
          <Link to={`/vehicle/${vehicle.id}`} className="text-lg font-bold leading-tight hover:text-blue-600 transition-colors line-clamp-2">
            {vehicle.title}
          </Link>
          <div className="text-2xl font-black mt-2">
            ${vehicle.price.toLocaleString()}
            <span className="text-sm font-normal text-gray-500 ml-1">Drive away</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-gray-400" />
            <span>{vehicle.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span>{vehicle.location}, {vehicle.state}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {vehicle.category}
          </span>
          <Link 
            to={`/vehicle/${vehicle.id}`}
            className="text-sm font-bold text-blue-600 hover:underline"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
});

VehicleCard.displayName = 'VehicleCard';

export default VehicleCard;
