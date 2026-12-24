
export interface Computer {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  images: string[];
  price?: string;

  specifications: {
    screenSize: string;
    processor: string;
    ram: string;
    storage: string;
    graphics: string;
    operatingSystem: string;
    resolution: string;
  };

  details: {
    color: string;
    releaseYear: string;
    displayType: string;
    touchscreen: boolean;
    connectivity: string[];
    ports: string[];
    warranty: string;
  };
}

export const computers: Computer[] = [
  {
    id: 'dell-ec27250',
    brand: 'Dell',
    model: 'DEC27250-5500WHT-PUS',
    name: 'Dell 27 All-in-One EC27250',
    description:
      '27-inch All-in-One desktop with Intel Core i5 processor, 16GB RAM and 512GB SSD.',

    images: [
      '/images/computers/comp1.1.webp',
      '/images/computers/comp1.2.webp',
      '/images/computers/comp1.3.webp',
      '/images/computers/comp1.4.webp',
    ],

    specifications: {
      screenSize: '27 inches',
      processor: 'Intel Core i5-1334U',
      ram: '16GB DDR5',
      storage: '512GB PCIe SSD',
      graphics: 'Intel Iris Xe Graphics',
      operatingSystem: 'Windows 11 Home',
      resolution: '1920 × 1080 (Full HD)',
    },

    details: {
      color: 'White',
      releaseYear: '2025',
      displayType: 'IPS LCD',
      touchscreen: false,
      connectivity: ['Wi-Fi', 'Bluetooth'],
      ports: [
        '2 × HDMI 1.4',
        '4 × USB-A 3.2',
        '1 × USB-C 3.2',
      ],
      warranty: '1 year',
    },
  },

  {
    id: 'hp-omnistudio-24',
    brand: 'HP',
    model: '24-cz0014',
    name: 'HP OmniStudio 23.8" All-in-One',
    description:
      '23.8-inch touchscreen All-in-One with Intel Core 3 304, 8GB RAM and 512GB SSD.',

    images: [
      '/images/computers/comp2.1.webp',
      '/images/computers/comp2.2.webp',
      '/images/computers/comp2.3.webp',
       '/images/computers/comp2.4.webp',
      '/images/computers/comp2.5.webp',
      '/images/computers/comp2.6.webp',
    ],

    specifications: {
      screenSize: '23.8 inches',
      processor: 'Intel Core 3 304',
      ram: '8GB DDR5',
      storage: '512GB PCIe SSD',
      graphics: 'Intel Graphics',
      operatingSystem: 'Windows 11 Home',
      resolution: '1920 × 1080 (Full HD)',
    },

    details: {
      color: 'Cotton White',
      releaseYear: '2026',
      displayType: 'IPS LCD',
      touchscreen: true,
      connectivity: ['Wi-Fi 6', 'Bluetooth'],
      ports: [
        '1 × HDMI 2.0',
        '2 × USB-C 4',
        '1 × USB-A 3.1',
        '2 × USB-A 2.0',
      ],
      warranty: '1 year',
    },
  },

  {
  id: 'lenovo-a100',
  brand: 'Lenovo',
  model: 'F0JN0002US',
  name: 'Lenovo A100 23.8" Full HD All-in-One',
  description:
    '23.8-inch Full HD All-in-One desktop with Intel Processor N100, 8GB DDR5 RAM and 256GB SSD.',

  images: [
    '/images/computers/comp3.1.webp',
    '/images/computers/comp3.2.webp',
    '/images/computers/comp3.3.webp',
    '/images/computers/comp3.4.webp',
    '/images/computers/comp3.5.webp',
    '/images/computers/comp3.6.webp',
    '/images/computers/comp3.7.webp',
    '/images/computers/comp3.8.webp',
  ],

  specifications: {
    screenSize: '23.8 inches',
    processor: 'Intel Processor N100',
    ram: '8GB DDR5 4800MHz',
    storage: '256GB SSD',
    graphics: 'Intel UHD Graphics',
    operatingSystem: 'Windows 11 Home',
    resolution: '1920 × 1080 (Full HD)',
  },

  details: {
    color: 'Cloud Grey',
    releaseYear: '2026',
    displayType: 'IPS LCD',
    touchscreen: false,
    connectivity: ['Wi-Fi 6', 'Bluetooth', 'Ethernet'],
    ports: [
      '1 × HDMI 1.4',
      '2 × USB-A 2.0',
      '2 × USB-A 3.2 Gen 2',
      '1 × RJ-45 Ethernet',
      '1 × Audio Combo Jack',
    ],
    warranty: '1 year limited',
  },
},
];
