import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { 
  setCategoryFilter, 
  setLocationFilter, 
  setConditionFilter, 
  clearFilters 
} from '../store/listingsSlice';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';

const Sidebar = React.memo(() => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.listings.filters);

  const categories = ['Truck', 'Trailer', 'Van', 'Ute', 'SUV'];
  const states = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'NT', 'ACT'];
  const conditions = ['New', 'Used'];

  const toggleFilter = (list: string[], item: string) => {
    return list.includes(item) 
      ? list.filter(i => i !== item) 
      : [...list, item];
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-6 sticky top-24 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-lg text-blue-900">
          <Filter className="w-5 h-5" />
          Filters
        </div>
        <button 
          onClick={() => dispatch(clearFilters())}
          className="text-sm text-blue-600 font-semibold hover:underline"
        >
          Clear all
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <FilterGroup title="Category" defaultOpen={true}>
          <div className="flex flex-col gap-2 mt-3 pl-1">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.category.includes(cat)}
                  onChange={() => dispatch(setCategoryFilter(toggleFilter(filters.category, cat)))}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all"
                />
                <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </FilterGroup>

        <FilterGroup title="Condition">
          <div className="flex flex-col gap-2 mt-3 pl-1">
            {conditions.map((cond) => (
              <label key={cond} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.condition.includes(cond)}
                  onChange={() => dispatch(setConditionFilter(toggleFilter(filters.condition, cond)))}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all"
                />
                <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{cond}</span>
              </label>
            ))}
          </div>
        </FilterGroup>

        <FilterGroup title="Location (State)">
          <div className="flex flex-col gap-2 mt-3 pl-1">
            {states.map((state) => (
              <label key={state} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.location.includes(state)}
                  onChange={() => dispatch(setLocationFilter(toggleFilter(filters.location, state)))}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all"
                />
                <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{state}</span>
              </label>
            ))}
          </div>
        </FilterGroup>
      </div>
    </div>
  );
});

const FilterGroup = ({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full font-bold text-gray-900 group py-2"
      >
        <span className="group-hover:text-blue-600 transition-colors">{title}</span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
        )}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        {children}
      </div>
    </div>
  );
};

Sidebar.displayName = 'Sidebar';

export default Sidebar;
