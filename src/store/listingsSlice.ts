import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Vehicle, FilterState } from '../types/vehicle';
import { MOCK_VEHICLES } from '../data/mockData';

export type SortOption = 'featured' | 'price_low' | 'price_high' | 'year_newest';

interface ListingsState {
  vehicles: Vehicle[];
  filteredVehicles: Vehicle[];
  filters: FilterState;
  sortBy: SortOption;
  loading: boolean;
  error: string | null;
}

const initialState: ListingsState = {
  vehicles: MOCK_VEHICLES,
  filteredVehicles: MOCK_VEHICLES,
  filters: {
    searchQuery: '',
    category: [],
    make: [],
    priceRange: [0, 1000000],
    location: [],
    condition: [],
  },
  sortBy: 'featured',
  loading: false,
  error: null,
};

const listingsSlice = createSlice({
  name: 'listings',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
      applyFiltersAndSort(state);
    },
    setCategoryFilter: (state, action: PayloadAction<string[]>) => {
      state.filters.category = action.payload;
      applyFiltersAndSort(state);
    },
    setPriceRangeFilter: (state, action: PayloadAction<[number, number]>) => {
      state.filters.priceRange = action.payload;
      applyFiltersAndSort(state);
    },
    setLocationFilter: (state, action: PayloadAction<string[]>) => {
      state.filters.location = action.payload;
      applyFiltersAndSort(state);
    },
    setConditionFilter: (state, action: PayloadAction<string[]>) => {
      state.filters.condition = action.payload;
      applyFiltersAndSort(state);
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
      applyFiltersAndSort(state);
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      applyFiltersAndSort(state);
    },
  },
});

function applyFiltersAndSort(state: ListingsState) {
  const { searchQuery, category, priceRange, location, condition } = state.filters;
  
  // Apply Filters
  let result = state.vehicles.filter((vehicle) => {
    const matchesSearch = vehicle.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vehicle.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vehicle.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = category.length === 0 || category.includes(vehicle.category);
    const matchesPrice = vehicle.price >= priceRange[0] && vehicle.price <= priceRange[1];
    const matchesLocation = location.length === 0 || location.includes(vehicle.state);
    const matchesCondition = condition.length === 0 || condition.includes(vehicle.condition);

    return matchesSearch && matchesCategory && matchesPrice && matchesLocation && matchesCondition;
  });

  // Apply Sorting
  switch (state.sortBy) {
    case 'price_low':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_high':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'year_newest':
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      // Featured/Default - no specific sort or could be a random/priority sort
      break;
  }

  state.filteredVehicles = result;
}

export const { 
  setSearchQuery, 
  setCategoryFilter, 
  setPriceRangeFilter, 
  setLocationFilter, 
  setConditionFilter,
  setSortBy,
  clearFilters 
} = listingsSlice.actions;

export default listingsSlice.reducer;
