// Types globaux pour l'application Niyya leadsGenerator

export interface Lead {
  name: string;
  address: string;
  phone: string;
  website: string;
  source: string;
}

export interface GooglePlaceResult {
  place_id: string;
  name: string;
  formatted_address?: string;
  formatted_phone_number?: string;
  website?: string;
}

export interface APIErrorResponse {
  error: string;
}

