
export interface StorageVariant {
  capacity: string;
  storageCapacity: number;
  maxReadSpeed: number;
  maxWriteSpeed: number;
  modelNumber: string;
  upc: string;
  bsin: string;
  sku: string;
}

export interface StorageProduct {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  images: string[];
  specifications: {
    driveType: string;
    formFactor: string;
    interface: string;
    internalOrExternal: string;
    compatibility: string[];
    usage: string[];
  };
  details: {
    height: string;
    width: string;
    weight: string;
    warrantyParts: string;
    warrantyLabor: string;
  };
  variants: StorageVariant[];
}

export const storageProducts: StorageProduct[] = [
  {
    id: 'samsung-990-ssd',
    brand: 'Samsung',
    model: '990',
    name: 'Samsung 990 Internal PCIe Gen 4 NVMe SSD',
    description:
      'High-performance internal NVMe SSD with PCIe Gen 4 technology, delivering fast read and write speeds for everyday computing, gaming, and professional workloads.',
    images: [
      '/images/storage/harddisk1.1.webp',
      '/images/storage/harddisk1.2.webp',
      '/images/storage/harddisk1.3.webp',
      '/images/storage/harddisk1.4.webp',
      '/images/storage/harddisk1.5.webp',
      '/images/storage/harddisk1.6.webp',
      '/images/storage/harddisk1.7.webp',
    ],
    specifications: {
      driveType: 'SSD',
      formFactor: 'M.2 2280',
      interface: 'PCIe Gen 4 x4',
      internalOrExternal: 'Internal',
      compatibility: ['Laptop computers', 'Desktop computers'],
      usage: ['Everyday computing'],
    },
    details: {
      height: '0.9 inches',
      width: '3.2 inches',
      weight: '0.2 ounces',
      warrantyParts: '3 years',
      warrantyLabor: '3 years',
    },
    variants: [
      {
        capacity: '1TB',
        storageCapacity: 1000,
        maxReadSpeed: 7150,
        maxWriteSpeed: 6450,
        modelNumber: 'MZ-V9V1T0B/AM',
        upc: '198957280818',
        bsin: 'JJGRF3QVGW',
        sku: '6680742',
      },
      {
        capacity: '2TB',
        storageCapacity: 2000,
        maxReadSpeed: 7250,
        maxWriteSpeed: 6450,
        modelNumber: 'MZ-V9V2T0B/AM',
        upc: '198957280801',
        bsin: 'JJGRF3QVGJ',
        sku: '12891091',
      },
    ],
  },
  {
    id: 'samsung-990-evo-plus-ssd',
    brand: 'Samsung',
    model: '990 EVO Plus',
    name: 'Samsung 990 EVO Plus Internal PCIe Gen 4 NVMe SSD',
    description:
      'High-performance internal NVMe SSD featuring PCIe Gen 4 x4 and PCIe 5.0 x2 compatibility. Delivers read speeds of up to 7,250 MB/s, making it suitable for everyday computing, gaming, and performance-intensive workloads.',
    images: [
      '/images/storage/harddisk2.1.webp',
      '/images/storage/harddisk2.2.webp',
      '/images/storage/harddisk2.3.webp',
      '/images/storage/harddisk2.4.webp',
      '/images/storage/harddisk2.5.webp',
    ],
    specifications: {
      driveType: 'SSD',
      formFactor: 'M.2 2280',
      interface: 'PCIe Gen 4 x4',
      internalOrExternal: 'Internal',
      compatibility: ['Desktop computers', 'Laptop computers'],
      usage: [
        'Everyday computing',
        'Gaming',
        'Performance computing',
      ],
    },
    details: {
      height: '0.093 inches',
      width: '0.87 inches',
      weight: '0.32 ounces',
      warrantyParts: '5 years',
      warrantyLabor: '5 years',
    },
    variants: [
      {
        capacity: '1TB',
        storageCapacity: 1000,
        maxReadSpeed: 7150,
        maxWriteSpeed: 6300,
        modelNumber: 'MZ-V9S1T0B/AM',
        upc: '887276843711',
        bsin: 'J3ZYG2TVFS',
        sku: '6601256',
      },
      {
        capacity: '2TB',
        storageCapacity: 2000,
        maxReadSpeed: 7250,
        maxWriteSpeed: 6300,
        modelNumber: 'MZ-V9S2T0B/AM',
        upc: '887276843674',
        bsin: 'J3ZYG2TV4V',
        sku: '6601257',
      },
      {
        capacity: '4TB',
        storageCapacity: 4000,
        maxReadSpeed: 7250,
        maxWriteSpeed: 6300,
        modelNumber: 'MZ-V9S4T0B/AM',
        upc: '887276843667',
        bsin: 'J3ZYG2TV4T',
        sku: '6601260',
      },
    ],
  },
  {
    id: 'lexar-nm790',
    brand: 'Lexar',
    model: 'NM790',
    name: 'Lexar NM790 M.2 2280 PCIe Gen 4x4 NVMe SSD',
    description:
      'High-performance PCIe Gen 4x4 NVMe SSD with read speeds up to 7,400 MB/s and write speeds up to 6,500 MB/s. Designed for gaming, demanding applications, and everyday computing. Compatible with PlayStation 5.',
    images: [
      '/images/storage/harddisk3.1.webp',
      '/images/storage/harddisk3.2.webp',
      '/images/storage/harddisk3.3.webp',
      '/images/storage/harddisk3.4.webp',
      '/images/storage/harddisk3.5.webp',
      '/images/storage/harddisk3.6.webp',
      '/images/storage/harddisk3.7.webp',
    ],
    specifications: {
      driveType: 'SSD',
      internalOrExternal: 'Internal',
      compatibility: ['PlayStation 5'],
      formFactor: 'M.2 2280',
      interface: 'PCIe Gen 4 x4',
      usage: [
        'Gaming',
        'Enterprise/server',
        'Everyday computing',
      ],
    },
    details: {
      height: '0.1 inches',
      width: '0.87 inches',
      weight: '3.15 ounces',
      warrantyParts: '5 years',
      warrantyLabor: 'None',
    },
    variants: [
      {
        capacity: '1TB',
        storageCapacity: 1000,
        maxReadSpeed: 7400,
        maxWriteSpeed: 6500,
        modelNumber: 'LNM790X001T-RNNNU',
        upc: '843367131365',
        bsin: 'J36XPK4PXQ',
        sku: '6679915',
      },
      {
        capacity: '2TB',
        storageCapacity: 2000,
        maxReadSpeed: 7400,
        maxWriteSpeed: 6500,
        modelNumber: 'LNM790X002T-RNNNU',
        upc: '843367131358',
        bsin: 'J36XPK4PXL',
        sku: '6679927',
      },
      {
        capacity: '4TB',
        storageCapacity: 4000,
        maxReadSpeed: 7400,
        maxWriteSpeed: 6500,
        modelNumber: 'LNM790X004T-RNNNU',
        upc: '843367131440',
        bsin: 'J36XPK4PGQ',
        sku: '6679925',
      },
    ],
  },
];
