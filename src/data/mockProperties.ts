import { faker } from '@faker-js/faker';
import { Property } from '../types';

const propertyTypes = ['Entire home', 'Private room', 'Shared room', 'Hotel room'];
const amenitiesList = [
  'WiFi', 'Kitchen', 'Washer', 'Dryer', 'Air conditioning', 'Heating',
  'Dedicated workspace', 'TV', 'Hair dryer', 'Iron', 'Pool', 'Hot tub',
  'Free parking', 'Gym', 'Breakfast', 'Smoking allowed', 'Pets allowed'
];

const propertyImages = [
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
];

export const generateMockProperties = (count: number = 24): Property[] => {
  return Array.from({ length: count }, () => {
    const bedrooms = faker.number.int({ min: 1, max: 6 });
    const bathrooms = faker.number.int({ min: 1, max: 4 });
    const guests = faker.number.int({ min: 1, max: 12 });
    
    return {
      id: faker.string.uuid(),
      title: faker.lorem.words({ min: 3, max: 6 }),
      location: `${faker.location.city()}, ${faker.location.country()}`,
      price: faker.number.int({ min: 50, max: 500 }),
      rating: parseFloat(faker.number.float({ min: 3.5, max: 5.0 }).toFixed(1)),
      reviewCount: faker.number.int({ min: 10, max: 300 }),
      images: faker.helpers.arrayElements(propertyImages, { min: 3, max: 5 }),
      host: {
        name: faker.person.fullName(),
        avatar: faker.image.avatar(),
        superhost: faker.datatype.boolean(0.3),
      },
      amenities: faker.helpers.arrayElements(amenitiesList, { min: 5, max: 12 }),
      description: faker.lorem.paragraphs(3),
      propertyType: faker.helpers.arrayElement(propertyTypes),
      bedrooms,
      bathrooms,
      guests,
      availability: {
        startDate: faker.date.future().toISOString().split('T')[0],
        endDate: faker.date.future({ years: 1 }).toISOString().split('T')[0],
      },
    };
  });
};

export const mockProperties = generateMockProperties();
