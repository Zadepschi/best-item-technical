
export interface ServerProduct {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  images: string[];
  price?: string;

  specifications: {
    formFactor: string;
    processor: string;
    processorBrand: string;
    processorSpeed: string;
    processorType: string;
    memory: string;
    storageProtocol: string;
    operatingSystem: string;
    rackUnits: string;
    color: string;
  };

  details: {
    largestAvailableSSD: string;
    opticalDrive: string;

    dimensions: {
      height: string;
      width: string;
      length: string;
      weight: string;
    };

    warranty: {
      parts: string;
      labor: string;
    };

    upc: string;
    bsin: string;
    sku: string;
  };
}

export const serverProducts: ServerProduct[] = [
  {
    id: 'hpe-proliant-microserver-gen11',
    brand: 'HP',
    model: 'P74439-005',
    name: 'HPE SMART CHOICE ProLiant MicroServer Gen11 Ultra Micro Tower Server',

    description:
      'The HPE ProLiant MicroServer Gen11 is a compact server designed for small businesses and professional environments. Powered by an Intel Pentium Gold G7400 processor and equipped with 16 GB of RAM, it provides a practical solution for essential business workloads and server infrastructure.',

    images: [
      '/images/servers/server1.3.webp',
      '/images/servers/server1.5.jpg',
      '/images/servers/server1.2.webp',
      '/images/servers/server1.4.webp',
      '/images/servers/server1.1.webp',
    ],

    specifications: {
      formFactor: 'Miniature server',
      processor: 'Intel Pentium Gold G7400',
      processorBrand: 'Intel',
      processorSpeed: '3.7 GHz',
      processorType: 'Pentium Gold',
      memory: '16 GB RAM',
      storageProtocol: 'Serial ATA (SATA)',
      operatingSystem: 'Windows Embedded Standard',
      rackUnits: '0U',
      color: 'Black',
    },

    details: {
      largestAvailableSSD: '0 GB',
      opticalDrive: 'Not Applicable',

      dimensions: {
        height: '6.1 inches',
        width: '10.3 inches',
        length: '9.8 inches',
        weight: '16.75 lbs',
      },

      warranty: {
        parts: '1 Year Warranty',
        labor: '1 Year Warranty',
      },

      upc: '190017741192',
      bsin: 'JJ82GZPP5T',
      sku: '12192144',
    },
  },

  {
    id: 'buffalo-terastation-ws5420dn',
    brand: 'Buffalo',
    model: 'WS5420DN',
    name: 'BUFFALO TeraStation WS5420DN 4-Bay Windows Server IoT 2025 Desktop NAS 32TB (4x8TB) HDD Included TAA Compliant - Intel',

    description:
      'Buffalo TeraStation WS5420DN 4-Bay Desktop NAS with Windows Server IoT 2025. Includes four 8TB hard drives for a total storage capacity of 32TB. Features an Intel Xeon processor, DDR4 SDRAM memory, RAID support and three RJ-45 network ports.',

    images: [
      '/images/servers/server2.1.webp',
      '/images/servers/server2.2.webp',
      '/images/servers/server2.3.webp',
      '/images/servers/server2.4.webp',
      '/images/servers/server2.5.webp',
      '/images/servers/server2.6.webp',
    ],

    specifications: {
      formFactor: 'Desktop NAS',
      processor: 'Intel Xeon',
      processorBrand: 'Intel',
      processorSpeed: 'Not specified',
      processorType: 'Intel Xeon',
      memory: 'DDR4 SDRAM',
      storageProtocol: 'Not specified',
      operatingSystem: 'Windows Server IoT 2025',
      rackUnits: '0U',
      color: 'Black',
    },

    details: {
      largestAvailableSSD: 'Not specified',
      opticalDrive: 'Not specified',

      dimensions: {
        height: '8.5 inches',
        width: '6.7 inches',
        length: '9.1 inches',
        weight: '17.55 lbs',
      },

      warranty: {
        parts: '3 Year OWC Limited Warranty',
        labor: '3 Year OWC Limited Warranty',
      },

      upc: '747464136417',
      bsin: 'JX5SQLXW8T',
      sku: '12207784',
    },
  },
];
