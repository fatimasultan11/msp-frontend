import type {
  TransferType,
  TransportAddon,
  TransportRouteOption,
  TransportVehicle,
} from "@/types/transport";

export const TRANSFER_TYPES: { id: TransferType; label: string; desc: string }[] = [
  {
    id: "airport_transfer",
    label: "Airport Transfer",
    desc: "Pickup and drop-off between airport and hotel.",
  },
  {
    id: "intercity_transfer",
    label: "Inter-city Transfer",
    desc: "Travel between major pilgrimage cities.",
  },
  {
    id: "hajj_shuttle",
    label: "Hajj Shuttle",
    desc: "Scheduled shuttle operations during Hajj days.",
  },
  {
    id: "private_hire",
    label: "Private Car Hire",
    desc: "Flexible hourly private vehicle with driver.",
  },
];

export const TRANSPORT_VEHICLES: TransportVehicle[] = [
  {
    id: "sedan",
    name: "Standard Sedan",
    capacity: 3,
    luggageCapacity: 2,
    basePrice: 180,
    comfort: "standard",
    recommendationReason: "Best for solo and couple travel with light luggage.",
  },
  {
    id: "suv",
    name: "SUV",
    capacity: 5,
    luggageCapacity: 4,
    basePrice: 280,
    comfort: "premium",
    recommendationReason: "Recommended for families with multiple bags.",
  },
  {
    id: "van",
    name: "7-Seater Van",
    capacity: 7,
    luggageCapacity: 7,
    basePrice: 340,
    comfort: "premium",
    recommendationReason: "Best for group pilgrims with luggage.",
  },
  {
    id: "luxury",
    name: "Luxury Sedan",
    capacity: 3,
    luggageCapacity: 3,
    basePrice: 420,
    comfort: "luxury",
    recommendationReason: "Premium comfort with dedicated chauffeur.",
  },
];

export const TRANSPORT_ROUTES: Record<TransferType, TransportRouteOption[]> = {
  airport_transfer: [
    {
      id: "apt-1",
      label: "JED Airport → Makkah Hotel",
      duration: "1h 10m",
      distance: "95 km",
      price: 280,
      pickup: "JED Arrivals Gate 4",
      dropoff: "Makkah Clock Tower District",
    },
    {
      id: "apt-2",
      label: "MED Airport → Madinah Hotel",
      duration: "35m",
      distance: "22 km",
      price: 190,
      pickup: "MED Arrivals Gate 2",
      dropoff: "Central Madinah Hotels",
    },
  ],
  intercity_transfer: [
    {
      id: "city-1",
      label: "Makkah ↔ Madinah",
      duration: "4h 30m",
      distance: "450 km",
      price: 560,
      pickup: "Makkah City Center",
      dropoff: "Madinah Hotel Zone",
    },
    {
      id: "city-2",
      label: "Makkah ↔ Jeddah",
      duration: "1h 00m",
      distance: "80 km",
      price: 240,
      pickup: "Makkah Haram Area",
      dropoff: "Jeddah Airport / City",
    },
  ],
  hajj_shuttle: [
    {
      id: "hajj-1",
      label: "Mina → Arafat Shuttle",
      duration: "45m",
      distance: "18 km",
      price: 85,
      pickup: "Mina Tent Zone A",
      dropoff: "Arafat Main Drop Point",
    },
    {
      id: "hajj-2",
      label: "Arafat → Muzdalifah Shuttle",
      duration: "50m",
      distance: "20 km",
      price: 90,
      pickup: "Arafat Main Drop Point",
      dropoff: "Muzdalifah North",
    },
  ],
  private_hire: [
    {
      id: "hire-1",
      label: "4 Hour City Hire",
      duration: "4h",
      distance: "Flexible",
      price: 360,
      pickup: "Hotel Lobby",
      dropoff: "Flexible",
    },
    {
      id: "hire-2",
      label: "8 Hour City Hire",
      duration: "8h",
      distance: "Flexible",
      price: 620,
      pickup: "Hotel Lobby",
      dropoff: "Flexible",
    },
  ],
};

export const TRANSPORT_ADDONS: TransportAddon[] = [
  {
    id: "meet_greet",
    label: "Meet & Greet",
    price: 60,
    description: "Airport concierge with name placard.",
  },
  {
    id: "wheelchair",
    label: "Wheelchair Assist",
    price: 45,
    description: "Vehicle support for reduced mobility passengers.",
  },
  {
    id: "child_seat",
    label: "Child Seat",
    price: 30,
    description: "Safety child seat setup before pickup.",
  },
];
