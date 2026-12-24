
export interface NetworkingProduct {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  images: string[];
  specifications: {
    wifiStandard: string;
    wifiSpeed: string;
    frequencyBands: string[];
    wifiRange: string;
    meshSystem: string;
    satellitesIncluded: string;
    connectedDevices: string;
    ethernetStandard: string;
    wiredBackhaul: string;
    security: string[];
    compatibility: string[];
  };
  details: {
    color: string;
    firewallType: string;
    qos: string;
    beamforming: boolean;
    muMimo: boolean;
    modem: boolean;
    wanPorts: string;
    lanPorts: string;
    portType: string;
    dimensions: {
      height: string;
      length: string;
      width: string;
      weight: string;
    };
    warranty: {
      parts: string;
      labor: string;
    };
    upc: string;
    sku: string;
  };
}

export const networkingProducts: NetworkingProduct[] = [
  {
    id: 'tp-link-deco-be65-pro',
    brand: 'TP-Link',
    model: 'Deco BE65 Pro (3-pack)',
    name: 'Deco 7 Pro BE11000 Tri-Band Wi-Fi 7 Whole Home Mesh Router System',
    description:
      'A high-performance tri-band Wi-Fi 7 mesh networking system designed to deliver fast, reliable connectivity throughout your home or business. The three-unit Deco BE65 Pro system supports multi-gigabit networking, wired backhaul, advanced security, and seamless mesh coverage.',
    images: [
      '/images/networking/networking1.1.webp',
      '/images/networking/networking1.2.webp',
      '/images/networking/networking1.3.webp',
      '/images/networking/networking1.4.webp',
      '/images/networking/networking1.5.webp',
      '/images/networking/networking1.6.webp',
      '/images/networking/networking1.7.webp',
      '/images/networking/networking1.8.webp',
      '/images/networking/networking1.9.webp',
    ],
    specifications: {
      wifiStandard: 'Wi-Fi 7 (802.11be)',
      wifiSpeed: 'Up to 11 Gbps',
      frequencyBands: ['2.4 GHz', '5 GHz', '6 GHz'],
      wifiRange: 'Up to 7,600 sq. ft.',
      meshSystem: 'Yes',
      satellitesIncluded: '3',
      connectedDevices: 'Up to 200',
      ethernetStandard: '10/100/1000/10000',
      wiredBackhaul: 'Yes',
      security: [
        'WPA3',
        'SPI Firewall',
        'DoS Protection',
        'Parental Controls',
        'Guest Network',
        'HomeShield',
      ],
      compatibility: ['Amazon Alexa', 'Google Home'],
    },
    details: {
      color: 'White',
      firewallType: 'SPI',
      qos: 'Yes',
      beamforming: true,
      muMimo: true,
      modem: false,
      wanPorts: '2',
      lanPorts: '1',
      portType: 'RJ-45',
      dimensions: {
        height: '6.93 inches',
        length: '4.23 inches',
        width: '4.23 inches',
        weight: '9.93 lbs',
      },
      warranty: {
        parts: '2 Year Limited',
        labor: '2 Year Limited Warranty',
      },
      upc: '810142820783',
      sku: '6578378',
    },
  },
];
