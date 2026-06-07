export type Vehicle = {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: 'Truck' | 'Trailer' | 'Van' | 'Ute' | 'SUV';
  make: string;
  model: string;
  year: number;
  location: string;
  state: string;
  mileage: number;
  transmission: 'Manual' | 'Automatic';
  fuelType: 'Diesel' | 'Petrol' | 'Electric' | 'Hybrid';
  engineSize?: string;
  power?: string;
  images: string[];
  description: string;
  features: string[];
  dealerName: string;
  dealerType: 'Dealer' | 'Private';
  condition: 'New' | 'Used';
  specs: Record<string, string>;
};

export type FilterState = {
  searchQuery: string;
  category: string[];
  make: string[];
  priceRange: [number, number];
  location: string[];
  condition: string[];
};
