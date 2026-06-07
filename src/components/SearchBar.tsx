import React, { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setSearchQuery } from '../store/listingsSlice';

const SearchBar = React.memo(() => {
  const dispatch = useAppDispatch();
  const currentQuery = useAppSelector((state) => state.listings.filters.searchQuery);
  const [localQuery, setLocalQuery] = useState(currentQuery);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setSearchQuery(localQuery));
  }, [dispatch, localQuery]);

  const handleClear = useCallback(() => {
    setLocalQuery('');
    dispatch(setSearchQuery(''));
  }, [dispatch]);

  return (
    <form onSubmit={handleSearch} className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
      </div>
      <input
        type="text"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        placeholder="Search by make, model or keyword..."
        className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
      />
      {localQuery && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </form>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
