import React, { useState, useMemo } from 'react';
import PropertyCard from '../components/PropertyCard';
import SearchFilters from '../components/SearchFilters';
import { mockProperties } from '../data/mockProperties';
import { SearchFilters as Filters } from '../types';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    priceRange: [0, 1000],
    propertyType: 'All',
    amenities: []
  });

  const filteredProperties = useMemo(() => {
    return mockProperties.filter(property => {
      // Location filter
      if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Price filter
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
        return false;
      }

      // Property type filter
      if (filters.propertyType !== 'All' && property.propertyType !== filters.propertyType) {
        return false;
      }

      // Guests filter
      if (property.guests < filters.guests) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity => 
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-white">
      <SearchFilters filters={filters} onFiltersChange={setFilters} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results info */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            {filteredProperties.length} stays
            {filters.location && ` in ${filters.location}`}
          </h1>
          <p className="text-gray-600 mt-1">
            Book unique places to stay and things to do.
          </p>
        </div>

        {/* Properties grid */}
        {filteredProperties.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No properties found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search filters to find more properties.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
