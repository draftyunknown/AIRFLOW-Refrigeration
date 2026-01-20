
import React from 'react';
import { Service, ServiceCategory, Product } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Precision Installation',
    description: 'Custom-designed refrigeration units for supermarkets and cold rooms.',
    category: ServiceCategory.COMMERCIAL,
    icon: '❄️'
  },
  {
    id: '2',
    title: 'Emergency Repair',
    description: '24/7 rapid response for critical refrigeration failures.',
    category: ServiceCategory.INDUSTRIAL,
    icon: '🛠️'
  },
  {
    id: '3',
    title: 'Airflow Optimization',
    description: 'Engineering services to maximize efficiency and reduce energy costs.',
    category: ServiceCategory.COMMERCIAL,
    icon: '🌪️'
  },
  {
    id: '4',
    title: 'Domestic Solutions',
    description: 'High-end home refrigeration maintenance and eco-friendly upgrades.',
    category: ServiceCategory.DOMESTIC,
    icon: '🏠'
  }
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'ArcticFlow X1000',
    type: 'Cold Room Unit',
    efficiency: 98,
    capacity: '500m³',
    image: 'https://picsum.photos/seed/refrig1/600/400'
  },
  {
    id: 'p2',
    name: 'EcoCool Residential',
    type: 'Multi-Door System',
    efficiency: 92,
    capacity: 'Domestic Large',
    image: 'https://picsum.photos/seed/refrig2/600/400'
  },
  {
    id: 'p3',
    name: 'Industrial Frost S7',
    type: 'Warehouse Chiller',
    efficiency: 95,
    capacity: '2000m³',
    image: 'https://picsum.photos/seed/refrig3/600/400'
  }
];
