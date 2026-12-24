
export interface Monitor {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  images: string[];
  price?: string;

  specifications: {
    screenSize: string;
    resolution: string;
    refreshRate: string;
    panelType: string;
    responseTime: string;
    brightness: string;
    contrastRatio: string;
    aspectRatio: string;
    hdr: string;
    colorGamut: string;
  };

  details: {
    color: string;
    displayType: string;
    displayContour: string;
    viewingAngle: string;
    connectivity: string[];
    ports: string[];
    synchronization: string;
    wallMountable: boolean;
    vesa: string;
    standType: string;
    standErgonomics: string[];
    webcam: boolean;
    speakers: boolean;
    dimensions: {
      width: string;
      heightWithStand: string;
      heightWithoutStand: string;
      depthWithStand: string;
      depthWithoutStand: string;
      weight: string;
    };
    warranty: string;
  };
}

export const monitors: Monitor[] = [
  // LG 27U41YA-B
  {
    id: 'lg-27u41ya-b',
    brand: 'LG',
    model: '27U41YA-B',
    name: 'LG 27" IPS FHD 120Hz Monitor with HDR10',
    description:
      '27-inch Full HD IPS monitor featuring a 120Hz refresh rate, 5ms response time, HDR10 support and a slim modern design.',

    images: [
      '/images/monitors/monitor1.1.webp',
      '/images/monitors/monitor1.2.webp',
      '/images/monitors/monitor1.3.webp',
      '/images/monitors/monitor1.4.webp',
      '/images/monitors/monitor1.5.webp',
      '/images/monitors/monitor1.6.webp',
    ],

    specifications: {
      screenSize: '27 inches',
      resolution: '1920 × 1080 (Full HD)',
      refreshRate: '120Hz',
      panelType: 'IPS',
      responseTime: '5ms',
      brightness: '250 cd/m²',
      contrastRatio: '1500:1',
      aspectRatio: '16:9',
      hdr: 'HDR10',
      colorGamut: '99% sRGB',
    },

    details: {
      color: 'Black',
      displayType: 'LED',
      displayContour: 'Flat',
      viewingAngle: '178° / 178°',
      connectivity: ['HDMI', 'Headphone Jack'],
      ports: [
        '1 × HDMI',
        '1 × Headphone Jack',
      ],
      synchronization: 'Not specified',
      wallMountable: true,
      vesa: '100 × 100 mm',
      standType: 'Fixed Height Stand',
      standErgonomics: ['Tilt'],
      webcam: false,
      speakers: false,

      dimensions: {
        width: '24.1 inches',
        heightWithStand: '18 inches',
        heightWithoutStand: '14.1 inches',
        depthWithStand: '8.7 inches',
        depthWithoutStand: '1.5 inches',
        weight: '9.3 lbs',
      },

      warranty: '1 Year Parts and Labor',
    },
  },

  // Samsung Odyssey G5 LS27FG502ENXZA
  {
    id: 'samsung-ls27fg502enxza',
    brand: 'Samsung',
    model: 'LS27FG502ENXZA',
    name: 'Samsung 27" Odyssey G5 QHD Fast IPS 180Hz Gaming Monitor',
    description:
      '27-inch QHD gaming monitor featuring a Fast IPS panel, 180Hz refresh rate, 1ms response time, HDR10 and compatibility with NVIDIA G-SYNC and AMD FreeSync.',

    images: [
      '/images/monitors/monitor2.1.webp',
      '/images/monitors/monitor2.2.webp',
      '/images/monitors/monitor2.3.webp',
      '/images/monitors/monitor2.4.webp',
      '/images/monitors/monitor2.5.webp',
      '/images/monitors/monitor2.6.webp',
      '/images/monitors/monitor2.7.webp',
      '/images/monitors/monitor2.8.webp',
    ],

    specifications: {
      screenSize: '27 inches',
      resolution: '2560 × 1440 (QHD)',
      refreshRate: '180Hz',
      panelType: 'Fast IPS (TFT)',
      responseTime: '1ms',
      brightness: '300 cd/m²',
      contrastRatio: '1000:1',
      aspectRatio: '16:9',
      hdr: 'HDR10',
      colorGamut: 'Not specified',
    },

    details: {
      color: 'Black',
      displayType: 'LCD',
      displayContour: 'Flat',
      viewingAngle: '178° / 178°',
      connectivity: [
        'DisplayPort 1.2',
        'HDMI 2.0',
      ],
      ports: [
        '1 × DisplayPort 1.2',
        '1 × HDMI 2.0',
      ],
      synchronization:
        'AMD FreeSync (Adaptive Sync), NVIDIA G-SYNC Compatible',
      wallMountable: true,
      vesa: '100 × 100 mm',
      standType: 'Adjustable Height Stand',
      standErgonomics: [
        'Tilt',
        'Pivot (up to 90°)',
        'Height Adjustment (up to 130 mm)',
        'Swivel (360°)',
      ],
      webcam: false,
      speakers: false,

      dimensions: {
        width: '24.2 inches',
        heightWithStand: '16.3–20.4 inches',
        heightWithoutStand: '14.2 inches',
        depthWithStand: '9.9 inches',
        depthWithoutStand: '1.8 inches',
        weight: '9 lbs',
      },

      warranty:
        '1 Year Parts and Labor',
    },
  },

  // Alienware AW2726DM
  {
    id: 'alienware-aw2726dm',
    brand: 'Alienware',
    model: 'AW2726DM',
    name: 'Alienware 27" QD-OLED QHD 240Hz Gaming Monitor',
    description:
      '27-inch QD-OLED gaming monitor with QHD resolution, a 240Hz refresh rate, ultra-fast 0.03ms response time, HDR support and AMD FreeSync Premium technology.',

    images: [
      '/images/monitors/monitor3.1.webp',
      '/images/monitors/monitor3.2.webp',
      '/images/monitors/monitor3.3.webp',
      '/images/monitors/monitor3.4.webp',
      '/images/monitors/monitor3.5.webp',
      '/images/monitors/monitor3.6.webp',
    ],

    specifications: {
      screenSize: '27 inches',
      resolution: '2560 × 1440 (QHD)',
      refreshRate: '240Hz',
      panelType: 'QD-OLED',
      responseTime: '0.03ms',
      brightness: '200 cd/m²',
      contrastRatio: '1,500,000:1',
      aspectRatio: '16:9',
      hdr: 'HDR',
      colorGamut: '99% NTSC',
    },

    details: {
      color: 'Black',
      displayType: 'OLED',
      displayContour: 'Flat',
      viewingAngle: '178° / 178°',
      connectivity: [
        'DisplayPort 1.4',
        'HDMI 2.1',
        'Headphone Out',
      ],
      ports: [
        '1 × DisplayPort 1.4',
        '2 × HDMI 2.1',
        '1 × Headphone Out',
        '1 × Kensington Security Lock Slot',
      ],
      synchronization:
        'AMD FreeSync Premium, VESA Adaptive-Sync',
      wallMountable: true,
      vesa: '100 × 100 mm',
      standType: 'Adjustable Height Stand',
      standErgonomics: [],
      webcam: false,
      speakers: false,

      dimensions: {
        width: '23.99 inches',
        heightWithStand: '15.49–20.6 inches',
        heightWithoutStand: '13.95 inches',
        depthWithStand: '9.19 inches',
        depthWithoutStand: '9.19 inches',
        weight: '13.01 lbs',
      },

      warranty:
        '3-Year Advanced Exchange Service and Premium Panel Exchange',
    },
  },
];
