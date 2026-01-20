
export enum ServiceCategory {
  COMMERCIAL = 'Commercial',
  DOMESTIC = 'Domestic',
  INDUSTRIAL = 'Industrial'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  type: string;
  efficiency: number;
  capacity: string;
  image: string;
}

export interface CalculatorState {
  roomWidth: number;
  roomHeight: number;
  roomDepth: number;
  ambientTemp: number;
  targetTemp: number;
}
