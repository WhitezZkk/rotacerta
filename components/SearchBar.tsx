import React, { useState, useCallback, useRef, useEffect } from 'react';
import { SearchIcon, XIcon, MapPinIcon } from './Icons';
import { searchPlaces } from '../services/routingService';
import { Place } from '../types';

interface SearchBarProps {
  onPlaceSelected: (place: Place) => void;
  onClear: () => void;
  isLoading: boolean;
  disabled: boolean;
  initialValue?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onPlaceSelected, onClear, isLoading, disabled, initialValue }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Place[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const debounceTimeout = useRef<number | null>(null);

  useEffect(() => {
    if (initialValue) {
      setQuery(initialValue);
    } else {
      setQuery('');
    }
  }, [initialValue]);

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }
    if (value.trim().length > 1) {
      debounceTimeout.current = window.setTimeout(async () => {
        const results = await searchPlaces(value);
        setSuggestions(results);
      }, 300);
    } else {
      setSuggestions([]);
    }
  }, []);
  
  const handleSelect = (place: Place) => {
    setQuery(place.name);
    setSuggestions([]);
    setIsFocused(false);
    onPlaceSelected(place);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    onClear();
  };

  const showSuggestions = isFocused && suggestions.length > 0;

  return (
    <div className="relative">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <SearchIcon className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)} // Delay to allow click on suggestions
          placeholder="Para onde vamos?"
          disabled={disabled}
          className="w-full pl-11 pr-12 py-3 bg-gray-800 bg-opacity-90 border border-gray-600 rounded-full shadow-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 outline-none disabled:opacity-50"
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
            ) : query && !disabled ? (
              <button type="button" onClick={handleClear} className="p-1 text-gray-400 hover:text-white">
                <XIcon className="w-5 h-5" />
              </button>
            ) : null}
        </div>
      </div>
      
      {showSuggestions && (
        <ul className="absolute w-full mt-2 bg-gray-800 border border-gray-700 rounded-2xl shadow-lg overflow-hidden z-20 animate-fade-in-sm">
          {suggestions.map((place) => (
            <li key={place.id}>
              <button
                onMouseDown={() => handleSelect(place)} // onMouseDown to fire before onBlur
                className="w-full text-left flex items-center px-4 py-3 hover:bg-gray-700 transition-colors duration-150"
              >
                <MapPinIcon className="w-6 h-6 mr-4 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white">{place.name}</p>
                  <p className="text-sm text-gray-400">{place.address}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
      <style>
        {`
          @keyframes fade-in-sm {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-sm {
            animation: fade-in-sm 0.2s ease-out;
          }
        `}
      </style>
    </div>
  );
};

export default SearchBar;
