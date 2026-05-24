export type Tier = {
  id: string;
  name: string;
  badge?: string;
  highlight?: boolean;
  priceHour: number; // IDR per hour
  pricePackage: { hours: number; price: number; label?: string };
  blurb: string;
  specs: { label: string; value: string }[];
  perks: string[];
  accent: 'cyan' | 'violet' | 'green';
};

export const tiers: Tier[] = [
  {
    id: 'regular',
    name: 'Regular',
    blurb:
      'Tuned mid-range rigs that crush 1080p esports titles with headroom to spare.',
    priceHour: 12000,
    pricePackage: { hours: 5, price: 50000, label: '5 Hours Pack' },
    specs: [
      { label: 'CPU', value: 'Ryzen 5 7600' },
      { label: 'GPU', value: 'RTX 3060 12GB' },
      { label: 'Memory', value: '16GB DDR5' },
      { label: 'Display', value: '24" 165Hz IPS' },
      { label: 'Peripherals', value: 'Logitech G-Series' },
      { label: 'Audio', value: 'HyperX Cloud II' },
    ],
    perks: [
      'Free welcome drink',
      'Ergonomic mesh chair',
      '1Gbps fiber, <8ms ping',
      'Cloud save & login profile',
    ],
    accent: 'cyan',
  },
  {
    id: 'vip',
    name: 'VIP',
    badge: 'Most Popular',
    highlight: true,
    blurb:
      'Flagship 10M IDR-class build. Smooth 1440p, ray-tracing on, and a private booth.',
    priceHour: 25000,
    pricePackage: { hours: 5, price: 100000, label: '5 Hours Pack' },
    specs: [
      { label: 'CPU', value: 'Ryzen 7 7800X3D' },
      { label: 'GPU', value: 'RTX 4060 Ti 8GB' },
      { label: 'Memory', value: '32GB DDR5 6000' },
      { label: 'Display', value: '27" QHD 240Hz' },
      { label: 'Peripherals', value: 'Razer Huntsman + Viper' },
      { label: 'Audio', value: 'SteelSeries Arctis Nova' },
    ],
    perks: [
      'Private semi-soundproof booth',
      'Premium racing-style chair',
      'Free coffee & soft drinks',
      'Priority booking & save slot',
    ],
    accent: 'violet',
  },
  {
    id: 'pro',
    name: 'Pro Streamer',
    blurb:
      'For creators and tournament teams. Dual-monitor capture rig with green-screen ready space.',
    priceHour: 45000,
    pricePackage: { hours: 5, price: 200000, label: '5 Hours Pack' },
    specs: [
      { label: 'CPU', value: 'Ryzen 9 7900X' },
      { label: 'GPU', value: 'RTX 4070 Super' },
      { label: 'Memory', value: '64GB DDR5' },
      { label: 'Display', value: 'Dual 27" 240Hz' },
      { label: 'Peripherals', value: 'Wooting + Pulsar' },
      { label: 'Audio', value: 'Shure SM7B + interface' },
    ],
    perks: [
      'Streaming preset (OBS / Streamlabs)',
      'Studio lighting + ring light',
      'Sound-treated booth',
      'Dedicated 2.5Gbps line',
    ],
    accent: 'green',
  },
];
