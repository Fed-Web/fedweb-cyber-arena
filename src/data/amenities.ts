import type { LucideIcon } from 'lucide-react';
import {
  Armchair,
  Snowflake,
  CigaretteOff,
  Cigarette,
  Coffee,
  Pizza,
  Wifi,
  ShieldCheck,
  Headphones,
  Trophy,
} from 'lucide-react';

export type Amenity = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const amenities: Amenity[] = [
  {
    icon: Armchair,
    title: 'Ergonomic Seating',
    desc: 'Secretlab-grade chairs with lumbar support, tuned for 8-hour grinds.',
  },
  {
    icon: Snowflake,
    title: 'Climate Controlled',
    desc: 'Twin AC zones held at a steady 22°C. Cool rigs, cooler heads.',
  },
  {
    icon: CigaretteOff,
    title: 'Non-Smoking Floor',
    desc: 'Sealed clean-air zone with HEPA filtration for the main arena.',
  },
  {
    icon: Cigarette,
    title: 'Smoking Lounge',
    desc: 'Dedicated ventilated lounge upstairs. Same hardware, separate air.',
  },
  {
    icon: Wifi,
    title: '1Gbps Fiber',
    desc: 'Dual-ISP failover, <8ms ping to Singapore. Built for ranked play.',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Security',
    desc: 'CCTV, locker storage, and on-site staff every hour of the day.',
  },
  {
    icon: Headphones,
    title: 'Voice Booths',
    desc: 'Sound-treated booths for streamers, scrims, and party calls.',
  },
  {
    icon: Trophy,
    title: 'Tournament Ready',
    desc: 'LAN backbone and stage zone for community events and qualifiers.',
  },
];

export type FnbItem = {
  icon: LucideIcon;
  title: string;
  desc: string;
  price: string;
};

export const fnbItems: FnbItem[] = [
  {
    icon: Coffee,
    title: 'Barista Coffee Bar',
    desc: 'Single-origin espresso, cold brew, and gamer-grade matcha lattes.',
    price: 'from 18K',
  },
  {
    icon: Pizza,
    title: 'Hot Kitchen',
    desc: 'Rice bowls, wings, and stone-baked pizzas served straight to your booth.',
    price: 'from 35K',
  },
  {
    icon: Trophy,
    title: 'Energy Station',
    desc: 'Curated stims: Red Bull, Monster, and house-made electrolyte mix.',
    price: 'from 22K',
  },
];
