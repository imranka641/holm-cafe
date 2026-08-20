export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export type MenuCategory = 
  | 'all'
  | 'coffee'
  | 'hot-drinks'
  | 'keep-cool'
  | 'fresh-juice'
  | 'smoothies'
  | 'breakfast'
  | 'croissants'
  | 'tartines'
  | 'melts'
  | 'salads'
  | 'extras';

export interface MenuItem {
  id: string;
  name: string;
  nameAr?: string;
  category: MenuCategory;
  price: number; // in EGP
  priceSecondary?: number; // e.g. double or options
  priceLabel?: string;
  priceLabelAr?: string;
  description: string;
  descriptionAr?: string;
  tags?: ('signature' | 'vegan' | 'vegetarian' | 'protein' | 'organic' | 'iced' | 'bestseller')[];
  image: string;
  options?: string[];
  optionsAr?: string[];
  servesAllDay?: boolean;
}

export interface CoffeeBean {
  id: string;
  name: string;
  nameAr?: string;
  origin: string;
  originAr?: string;
  process: string;
  processAr?: string;
  roastLevel: 'Light-Medium' | 'Medium' | 'Omni-Roast' | 'Espresso Roast';
  roastLevelAr?: string;
  altitude: string;
  tastingNotes: string[];
  tastingNotesAr?: string[];
  description: string;
  descriptionAr?: string;
  price250g: number;
  price500g: number;
  price1kg: number;
  image: string;
  inStock: boolean;
}

export interface TrayItem {
  item: MenuItem;
  quantity: number;
  selectedOption?: string;
  selectedOptionAr?: string;
  selectedMilk?: string;
  selectedMilkAr?: string;
  notes?: string;
}

export interface CateringInquiry {
  fullName: string;
  email: string;
  phone: string;
  eventType: 'Private Party' | 'Corporate Gathering' | 'Wedding / Engagement' | 'Birthday' | 'Pop-Up / Brand Event';
  eventDate: string;
  guestCount: number;
  location: string;
  selectedFlavors: string[];
  includeColdBrewBar: boolean;
  notes: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
