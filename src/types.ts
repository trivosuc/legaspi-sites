export interface Attraction {
  id: string;
  name: string;
  description: string;
  location: string;
  image: string;
  category: 'Nature' | 'Historical' | 'Adventure' | 'Architecture';
}

export interface Restaurant {
  id: string;
  name: string;
  specialty: string;
  description: string;
  location: string;
  image: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface ItineraryItem {
  id: string;
  time: string;
  activity: string;
  location: string;
}

export interface ItineraryPlan {
  id: string;
  name: string;
  items: ItineraryItem[];
}
