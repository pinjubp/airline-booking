export interface Flight {
    id: number;
    flight_number: string;
    airline_name: string;
    origin: string;
    destination: string;
    departure_time: string;
    arrival_time: string;
    price: number;
    total_seats: number;
    available_seats: number;
    status: 'scheduled' | 'delayed' | 'departed' | 'landed' | 'cancelled';
    created_at: string;
    updated_at: string;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

// ✅ New AffiliateLink type
export interface AffiliateLink {
  id: number;
  partner_name: string;
  route: string;
  url: string;
  clicks: number;
  created_at: string;
  updated_at: string;
}

