
export interface Accessory {
  id: string;
  brand: string;
  model: string;
  name: string;
  description: string;
  images: string[];

  specifications: {
    category: string;
    connectivity: string;
    mainFeature: string;
    compatibility: string;
  };

  details: Record<string, string>;
}

export const accessories: Accessory[] = [
  {
    id: 'razer-blackwidow-v4-pro',
    brand: 'Razer',
    model: 'RZ03-04680200-R3U1',
    name: 'Razer BlackWidow V4 Pro Full Size Wired Mechanical Gaming Keyboard',
    description:
      'Full-size wired mechanical gaming keyboard featuring Razer Green clicky switches, Chroma RGB backlighting, dedicated macro keys and a detachable wrist rest.',

    images: [
      '/images/accessories/Keyboard1.1.webp',
      '/images/accessories/Keyboard1.2.webp',
      '/images/accessories/Keyboard1.3.jpg',
      '/images/accessories/Keyboard1.4.jpg',
    ],

    specifications: {
      category: 'Mechanical Gaming Keyboard',
      connectivity: 'Wired USB-C',
      mainFeature: 'Razer Green Switches',
      compatibility: 'Windows, Mac, Linux',
    },

    details: {
      'Brand': 'Razer',
      'Model Number': 'RZ03-04680200-R3U1',
      'Product Name': 'BlackWidow V4 Pro Full Size Wired Mechanical Gaming Keyboard',
      'Color': 'Black',
      'Lighting Type': 'RGB',
      'Customizable Lighting': 'Yes',
      'Keyboard Type': 'Gaming, Programmable',
      'Form Factor': 'Full-size',
      'Keyboard Technology': 'Mechanical',
      'Number of Keys': '109',
      'Key Switch Type': 'Razer Green',
      'Key Switch Behavior': 'Clicky, Tactile',
      'Actuation Distance': '1.9 mm',
      'Actuation Force': '50 g',
      'Dedicated Macro Keys': 'Yes',
      'Number of Programmable Macros': '8',
      'Number of Programmable Keys': '108',
      'Maximum Number of Memory Profiles': '5',
      'Rollover': 'Full-key',
      'Multimedia Keys': 'Yes',
      'Palm Rest': 'Yes',
      'Keycap Material': 'ABS',
      'Connection Type': 'Wired',
      'Wired Connectivity': 'USB-C',
      'Cable Length': '6.5 feet',
      'Detachable Cable': 'Yes',
      'USB Passthrough': '1 × USB 2.0',
      'Operating System Compatibility': 'Windows, Mac, Linux',
      'Height': '1.73 inches',
      'Width': '6.01 inches',
      'Depth': '18.36 inches',
      'Weight': '57.76 ounces',
      'Warranty - Parts': '2 years',
      'Warranty - Labor': '2 years',
      'UPC': '840272903315',
    },
  },

  {
    id: 'logitech-pro-x-superlight',
    brand: 'Logitech',
    model: '910-005878',
    name: 'Logitech PRO X SUPERLIGHT Wireless Gaming Mouse',
    description:
      'Lightweight wireless gaming mouse featuring the HERO 25K optical sensor, 25600 DPI sensitivity, five programmable buttons and rechargeable battery.',

    images: [
      '/images/accessories/mause1.1.webp',
      '/images/accessories/mause1.2.webp',
      '/images/accessories/mause1.3.webp',
      '/images/accessories/mause1.4.webp',
      '/images/accessories/mause1.5.webp',
    ],

    specifications: {
      category: 'Wireless Gaming Mouse',
      connectivity: 'Wireless RF',
      mainFeature: 'HERO 25K Sensor',
      compatibility: 'Windows, macOS',
    },

    details: {
      'Brand': 'Logitech',
      'Model Number': '910-005878',
      'Product Name': 'PRO X SUPERLIGHT Lightweight Wireless Optical Gaming Mouse',
      'Color': 'Black',
      'Mouse Type': 'Gaming',
      'Maximum Sensitivity': '25600 DPI',
      'Minimum Sensitivity': '100 DPI',
      'Number of Buttons': '5',
      'Number of Thumb Buttons': '2',
      'Number of Programmable Buttons': '5',
      'Mouse Grip Style': 'Standard',
      'Handedness': 'Right-handed',
      'Tracking Method': 'Optical',
      'Connection Type': 'Wireless',
      'Wireless Connectivity': 'Radio Frequency (RF)',
      'Maximum Wireless Range': '33 feet',
      'Operating System Compatibility': 'Mac, Windows',
      'Mouse Power Source': 'Battery-powered',
      'Rechargeable Battery': 'Yes',
      'Wireless Charging': 'Yes',
      'Battery Chemistry': 'Lithium',
      'Height': '4.92 inches',
      'Length': '4.53 inches',
      'Width': '2.5 inches',
      'Weight': '63 grams',
      'Warranty - Parts': '2 years',
      'Warranty - Labor': 'None',
      'UPC': '097855158017',
    },
  },
];
