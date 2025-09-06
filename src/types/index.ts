export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  host: {
    name: string;
    avatar: string;
    superhost: boolean;
  };
  amenities: string[];
  description: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  availability: {
    startDate: string;
    endDate: string;
  };
}

export interface SearchFilters {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  priceRange: [number, number];
  propertyType: string;
  amenities: string[];
}
