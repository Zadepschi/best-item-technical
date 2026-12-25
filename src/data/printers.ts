
export interface PrinterProduct {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  images: string[];
  price?: string;

  specifications: {
    printerType: string[];
    printTechnology: string;
    color: string;
    networking: string[];
    isoColorPrintSpeed: string;
    isoMonoPrintSpeed: string;
    printResolution: string;
    scannerType: string;
    scannerResolution: string;
    duplexPrinting: boolean;
    photoPrinting: boolean;
    trayCapacity: string;
    dutyCycle: string;
  };

  details: {
    displayScreen: boolean;
    displayScreenSize: string;
    automaticDocumentFeeder: boolean;
    wideFormatPrinting: boolean;
    wideFormatScanning: boolean;
    wiredConnectivity: string[];
    wirelessConnectivity: string[];
    compatibleOperatingSystems: string[];
    minimumDocumentLength: string;
    maximumDocumentWidth: string;
    supportedPaperSizes: string[];
    paperFeeder: string;
    paperHandling: string;
    mediaWeight: {
      minimum: string;
      maximum: string;
    };
    compatibleMediaTypes: string[];
    compatibleCartridges: string[];
    inkCartridgesRequired: string[];
    inkCartridgesIncluded: string[];
    inkSubscription: boolean;
    memoryCardSlot: boolean;
    fax: boolean;
    maximumCopies: string;
    firstPageOutTime: string;
    energyStar: boolean;
    epeatLevel: string;
    dimensions: {
      height: string;
      width: string;
      depth: string;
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

export const printerProducts: PrinterProduct[] = [
  {
    id: 'canon-pixma-ts6520',
    brand: 'Canon',
    model: '7179C002',
    name: 'Canon PIXMA TS6520 Wireless All-In-One Inkjet Printer',
    description:
      'Wireless all-in-one inkjet printer with print, copy, and scan functionality, automatic two-sided printing, and mobile device compatibility.',
    images: [
      '/images/printers/printers1.1.webp',
      '/images/printers/printers1.2.webp',
      '/images/printers/printers1.3.webp',
      '/images/printers/printers1.4.webp',
      '/images/printers/printers1.5.webp',
      '/images/printers/printers1.6.webp',
      '/images/printers/printers1.7.webp',
      '/images/printers/printers1.8.webp',
      '/images/printers/printers1.9.webp',
      '/images/printers/printers1.11.webp',
      '/images/printers/printers1.12.webp',
      '/images/printers/printers1.13.webp',
    ],

    specifications: {
      printerType: ['All In One', 'Printer', 'Scanner', 'Copier'],
      printTechnology: 'Inkjet',
      color: 'Color',
      networking: ['Wired', 'Wireless'],
      isoColorPrintSpeed: '9 pages per minute',
      isoMonoPrintSpeed: '14 pages per minute',
      printResolution: 'Up to 1200 × 1200 dpi',
      scannerType: 'Flatbed',
      scannerResolution: 'Up to 1200 × 2400 dpi',
      duplexPrinting: true,
      photoPrinting: true,
      trayCapacity: '100 sheets',
      dutyCycle: 'Up to 500 pages',
    },

    details: {
      displayScreen: true,
      displayScreenSize: '1.42 inches',
      automaticDocumentFeeder: false,
      wideFormatPrinting: false,
      wideFormatScanning: false,
      wiredConnectivity: ['USB-A'],
      wirelessConnectivity: ['Wi-Fi'],
      compatibleOperatingSystems: [
        'Windows 11',
        'Windows 10',
        'Windows 8.1',
        'Windows 7 SP1',
        'macOS 12–14',
        'iOS',
        'Android',
        'iPadOS',
        'ChromeOS',
      ],
      minimumDocumentLength: '11 inches',
      maximumDocumentWidth: '8.5 inches',
      supportedPaperSizes: [
        '4 × 6 inches',
        '5 × 5 inches',
        '5 × 7 inches',
        '7 × 10 inches',
        '8 × 10 inches',
        'Letter (8.5 × 11 inches)',
        'US #10 Envelopes',
        'Card Size (91 × 55 mm)',
      ],
      paperFeeder: 'Cassette',
      paperHandling: '100 sheets of plain paper',
      mediaWeight: {
        minimum: '64 g/m²',
        maximum: '275 g/m²',
      },
      compatibleMediaTypes: [
        'Plain Paper',
        'Canon High Resolution Paper',
        'Photo Paper Plus Glossy II',
        'Photo Paper Glossy',
        'Matte Photo Paper',
        'Greeting Cards',
        'Restickable Photo Paper',
        'Envelopes',
        'Recycled Paper',
      ],
      compatibleCartridges: [
        'Canon PG-295 Black',
        'Canon CL-286 Color',
      ],
      inkCartridgesRequired: ['1 × Black', '1 × Tri-color'],
      inkCartridgesIncluded: ['1 × Black', '1 × Tri-color'],
      inkSubscription: true,
      memoryCardSlot: false,
      fax: false,
      maximumCopies: '99',
      firstPageOutTime: '9 seconds',
      energyStar: true,
      epeatLevel: 'Silver',
      dimensions: {
        height: '6.7 inches',
        width: '21 inches',
        depth: '14.8 inches',
        weight: '11.6 pounds',
      },
      warranty: {
        parts: '1 year limited',
        labor: '1 year limited',
      },
      upc: '013803386400',
      bsin: 'J7C86SHW87',
      sku: '6644334',
    },
  },

{
  id: 'epson-expression-premium-xp-7100',
  brand: 'Epson',
  model: 'C11CH03201',
  name: 'Epson Expression Premium XP-7100 Wireless All-In-One Inkjet Printer',
  description:
    'The Epson Expression Premium XP-7100 is a wireless all-in-one inkjet printer designed for high-quality photo printing and everyday document tasks. It features a 4.3-inch touchscreen, automatic two-sided printing, a 30-sheet automatic document feeder, and flexible connectivity options.',
  images: [
    '/images/printers/printers2.1.webp',
    '/images/printers/printers2.2.webp',
    '/images/printers/printers2.3.webp',
    '/images/printers/printers2.4.webp',
    '/images/printers/printers2.5.webp',
    '/images/printers/printers2.6.webp',
    '/images/printers/printers2.7.webp',
    '/images/printers/printers2.8.webp',
    '/images/printers/printers2.9.webp',
    '/images/printers/printers2.10.webp',
    '/images/printers/printers2.11.webp',
    '/images/printers/printers2.12.webp',
  ],
  specifications: {
    printerType: ['Copier', 'Printer', 'Scanner'],
    printTechnology: 'Inkjet',
    color: 'Black',
    networking: ['Wired', 'Wireless'],
    isoColorPrintSpeed: '11 pages per minute',
    isoMonoPrintSpeed: 'Not specified',
    printResolution: 'Up to 5760 x 1440 dpi',
    scannerType: 'Flatbed, Sheetfed',
    scannerResolution: 'Up to 2400 dpi',
    duplexPrinting: true,
    photoPrinting: true,
    trayCapacity: '120 sheets',
    dutyCycle: 'Light',
  },
  details: {
    displayScreen: true,
    displayScreenSize: '4.3 inches',
    automaticDocumentFeeder: true,
    wideFormatPrinting: false,
    wideFormatScanning: false,
    wiredConnectivity: ['USB-B', 'Ethernet'],
    wirelessConnectivity: ['Wi-Fi'],
    compatibleOperatingSystems: ['Windows', 'macOS'],
    minimumDocumentLength: '14 inches',
    maximumDocumentWidth: '8.5 inches',
    supportedPaperSizes: [
      '3.5" x 5"',
      '4" x 6"',
      '5" x 7"',
      '8" x 10"',
      '8.5" x 11"',
      '8.5" x 14"',
      'A4',
      'B5',
      'A5',
      'A6',
      'Half Letter',
      'Executive',
      '8.5" x 47"',
      '16:9 Wide',
    ],
    paperFeeder: 'Multipurpose tray',
    paperHandling:
      '100-sheet input tray, 30-sheet output tray, 20-sheet dedicated photo paper tray',
    mediaWeight: {
      minimum: 'Not specified',
      maximum: 'Not specified',
    },
    compatibleMediaTypes: ['Photo paper', 'Plain paper'],
    compatibleCartridges: ['Epson T410 Series'],
    inkCartridgesRequired: [
      '1 x Black',
      '1 x Photo Black',
      '1 x Cyan',
      '1 x Magenta',
      '1 x Yellow',
    ],
    inkCartridgesIncluded: [
      '1 x Black',
      '1 x Photo Black',
      '1 x Cyan',
      '1 x Magenta',
      '1 x Yellow',
    ],
    inkSubscription: false,
    memoryCardSlot: true,
    fax: false,
    maximumCopies: '99',
    firstPageOutTime: 'Not specified',
    energyStar: true,
    epeatLevel: 'Not specified',
    dimensions: {
      height: '7.5 inches',
      width: '15.4 inches',
      depth: '13.3 inches',
      weight: '21.5 pounds',
    },
    warranty: {
      parts: '1 year',
      labor: '1 year',
    },
    upc: '010343943674',
    bsin: 'J7JTY39Y4V',
    sku: '6280710',
  },
},

];

export const printers = printerProducts;