import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setSortBy } from '../store/listingsSlice';
import type { SortOption } from '../store/listingsSlice';
import VehicleCard from '../components/VehicleCard';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import { Menu, X } from 'lucide-react';

const ListingPage = () => {
  const dispatch = useAppDispatch();
  const filteredVehicles = useAppSelector((state) => state.listings.filteredVehicles);
  const sortBy = useAppSelector((state) => state.listings.sortBy);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSortBy(e.target.value as SortOption));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-gray-900">
          {filteredVehicles.length.toLocaleString()} Vehicles for sale in Australia
        </h1>
        <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold shadow-sm"
          >
            <Menu className="w-4 h-4" /> Filters
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
            <select 
              value={sortBy}
              onChange={handleSortChange}
              className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price_low">Price (Low to High)</option>
              <option value="price_high">Price (High to Low)</option>
              <option value="year_newest">Year (Newest)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-1">
          <Sidebar />
        </aside>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-[80%] max-w-[320px] bg-white shadow-2xl flex flex-col">
              <div className="p-4 border-b flex items-center justify-between">
                <span className="font-bold text-lg">Filters</span>
                <button onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6" /></button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <Sidebar />
              </div>
              <div className="p-4 border-t">
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg"
                >
                  Show Results
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="lg:col-span-3 flex flex-col gap-6">
          <SearchBar />
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white rounded-xl border border-dashed border-gray-300 shadow-sm">
                <p className="text-gray-500 font-medium">No vehicles found matching your criteria.</p>
                <button 
                  onClick={() => dispatch(setSortBy('featured'))}
                  className="text-blue-600 font-bold mt-2 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingPage;
