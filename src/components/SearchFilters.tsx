import React, { useState } from 'react';
import { Filter, ChevronDown } from 'lucide-react';
import { SearchFilters as Filters } from '../types';

interface SearchFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ filters, onFiltersChange }) => {
  const [showFilters, setShowFilters] = useState(false);

  const propertyTypes = ['All', 'Entire home', 'Private room', 'Shared room', 'Hotel room'];
  const amenities = [
    'WiFi', 'Kitchen', 'Washer', 'Pool', 'Free parking', 'Air conditioning',
    'Dedicated workspace', 'TV', 'Hot tub', 'Gym'
  ];

  const updateFilters = (updates: Partial<Filters>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Filter tabs */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8 overflow-x-auto">
            <button className="flex flex-col items-center p-2 text-gray-500 hover:text-gray-900 whitespace-nowrap">
              <span className="text-sm font-medium">Amazing views</span>
            </button>
            <button className="flex flex-col items-center p-2 text-gray-500 hover:text-gray-900 whitespace-nowrap">
              <span className="text-sm font-medium">Beachfront</span>
            </button>
            <button className="flex flex-col items-center p-2 text-gray-500 hover:text-gray-900 whitespace-nowrap">
              <span className="text-sm font-medium">Cabins</span>
            </button>
            <button className="flex flex-col items-center p-2 text-gray-500 hover:text-gray-900 whitespace-nowrap">
              <span className="text-sm font-medium">Trending</span>
            </button>
            <button className="flex flex-col items-center p-2 text-gray-500 hover:text-gray-900 whitespace-nowrap">
              <span className="text-sm font-medium">Luxury</span>
            </button>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:shadow-md transition-shadow"
          >
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters</span>
          </button>
        </div>

        {/* Advanced filters */}
        {showFilters && (
          <div className="mt-6 p-6 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Property Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Type
                </label>
                <select
                  value={filters.propertyType}
                  onChange={(e) => updateFilters({ propertyType: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                >
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={filters.priceRange[1]}
                    onChange={(e) => updateFilters({ 
                      priceRange: [filters.priceRange[0], parseInt(e.target.value)] 
                    })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>${filters.priceRange[0]}</span>
                    <span>${filters.priceRange[1]}+</span>
                  </div>
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Guests
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={filters.guests}
                  onChange={(e) => updateFilters({ guests: parseInt(e.target.value) || 1 })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={filters.location}
                  onChange={(e) => updateFilters({ location: e.target.value })}
                  placeholder="Where are you going?"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Amenities */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Amenities
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {amenities.map((amenity) => (
                  <label key={amenity} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.amenities.includes(amenity)}
                      onChange={(e) => {
                        const newAmenities = e.target.checked
                          ? [...filters.amenities, amenity]
                          : filters.amenities.filter(a => a !== amenity);
                        updateFilters({ amenities: newAmenities });
                      }}
                      className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Clear filters */}
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => updateFilters({
                  location: '',
                  checkIn: '',
                  checkOut: '',
                  guests: 1,
                  priceRange: [0, 1000],
                  propertyType: 'All',
                  amenities: []
                })}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
              >
                Clear all
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilters;
