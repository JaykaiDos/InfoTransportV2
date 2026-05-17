export interface BusLine {
  id: string;
  name: string;
  company: string;
  status: 'Normal' | 'Demorado' | 'Parado';
  eta: string;
  nextStop: string;
  lat: number;
  lng: number;
  color: string;
}

export interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info';
  title: string;
  description: string;
  timestamp: Date;
  affectedLines?: string[];
}

export interface Report {
  id: string;
  type: 'inundacion' | 'paro' | 'desvio' | 'accidente';
  description: string;
  lat: number;
  lng: number;
  timestamp: Date;
  status: 'pending' | 'verified';
}
