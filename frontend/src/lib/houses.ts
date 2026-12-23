import type { HousingFormValues, OceanProximity } from "./types";

export type House = {
  id: string;
  title: string;
  location: string;
  description: string;
  beds: number;
  baths: number;
  sqft: number;
  ocean: OceanProximity;
  rating: number;
  reviews: number;
  images: string[];
  features: HousingFormValues;
};

export const HOUSES: House[] = [
  {
    id: "sausalito-bay",
    title: "Sausalito Bay Residence",
    location: "Sausalito, Near Bay",
    description:
      "A light-filled hillside home looking over the Golden Gate. Quiet streets, ferry access, and a classic Near Bay block.",
    beds: 4,
    baths: 3,
    sqft: 2480,
    ocean: "NEAR BAY",
    rating: 4.9,
    reviews: 128,
    images: [
      "/houses/sausalito-1.jpg",
      "/houses/sausalito-2.jpg",
      "/houses/sausalito-3.jpg",
      "/houses/sausalito-4.jpg",
      "/houses/sausalito-5.jpg",
    ],
    features: {
      longitude: "-122.48",
      latitude: "37.85",
      housing_median_age: "41",
      total_rooms: "1880",
      total_bedrooms: "320",
      population: "980",
      households: "310",
      median_income: "8.32",
      ocean_proximity: "NEAR BAY",
    },
  },
  {
    id: "malibu-bluff",
    title: "Malibu Bluff House",
    location: "Malibu, Near Ocean",
    description:
      "Coastal living with salt air and long Pacific views. High-income near-ocean blocks often sit near the dataset cap.",
    beds: 5,
    baths: 4,
    sqft: 3120,
    ocean: "NEAR OCEAN",
    rating: 4.8,
    reviews: 96,
    images: [
      "/houses/malibu-1.jpg",
      "/houses/malibu-2.jpg",
      "/houses/malibu-3.jpg",
      "/houses/malibu-4.jpg",
      "/houses/malibu-5.jpg",
    ],
    features: {
      longitude: "-118.79",
      latitude: "34.03",
      housing_median_age: "28",
      total_rooms: "2460",
      total_bedrooms: "410",
      population: "1120",
      households: "380",
      median_income: "10.15",
      ocean_proximity: "NEAR OCEAN",
    },
  },
  {
    id: "irvine-garden",
    title: "Irvine Garden Court",
    location: "Irvine, <1H Ocean",
    description:
      "A family block less than an hour from the water. Tree-lined courts, schools nearby, and a strong median income.",
    beds: 4,
    baths: 3,
    sqft: 2210,
    ocean: "<1H OCEAN",
    rating: 4.7,
    reviews: 84,
    images: [
      "/houses/irvine-1.jpg",
      "/houses/irvine-2.jpg",
      "/houses/irvine-3.jpg",
      "/houses/irvine-4.jpg",
      "/houses/sausalito-4.jpg",
    ],
    features: {
      longitude: "-117.83",
      latitude: "33.68",
      housing_median_age: "22",
      total_rooms: "2100",
      total_bedrooms: "380",
      population: "1450",
      households: "420",
      median_income: "6.85",
      ocean_proximity: "<1H OCEAN",
    },
  },
  {
    id: "fresno-inland",
    title: "Fresno Inland Cottage",
    location: "Fresno, Inland",
    description:
      "A calmer inland neighbourhood with more space per household. Typical of Central Valley occupancy patterns.",
    beds: 3,
    baths: 2,
    sqft: 1540,
    ocean: "INLAND",
    rating: 4.4,
    reviews: 61,
    images: ["/houses/fresno-1.jpg", "/houses/fresno-2.jpg", "/houses/fresno-3.jpg", "/houses/irvine-3.jpg"],
    features: {
      longitude: "-119.77",
      latitude: "36.75",
      housing_median_age: "32",
      total_rooms: "1620",
      total_bedrooms: "310",
      population: "1680",
      households: "390",
      median_income: "2.48",
      ocean_proximity: "INLAND",
    },
  },
  {
    id: "oakland-hills",
    title: "Oakland Hills Outlook",
    location: "Oakland, Near Bay",
    description:
      "Ridgeline streets above the bay. Older housing stock, higher occupancy, and a walkable village nearby.",
    beds: 3,
    baths: 2,
    sqft: 1860,
    ocean: "NEAR BAY",
    rating: 4.6,
    reviews: 73,
    images: [
      "/houses/oakland-1.jpg",
      "/houses/oakland-2.jpg",
      "/houses/oakland-3.jpg",
      "/houses/oakland-4.jpg",
    ],
    features: {
      longitude: "-122.23",
      latitude: "37.85",
      housing_median_age: "45",
      total_rooms: "1720",
      total_bedrooms: "290",
      population: "890",
      households: "265",
      median_income: "7.12",
      ocean_proximity: "NEAR BAY",
    },
  },
  {
    id: "santa-cruz-near",
    title: "Santa Cruz Shore House",
    location: "Santa Cruz, Near Ocean",
    description:
      "A compact coastal block a few streets from the beach. Salt air, older cottages, and weekend crowds.",
    beds: 3,
    baths: 2,
    sqft: 1680,
    ocean: "NEAR OCEAN",
    rating: 4.7,
    reviews: 88,
    images: [
      "/houses/santacruz-1.jpg",
      "/houses/santacruz-2.jpg",
      "/houses/santacruz-3.jpg",
      "/houses/santacruz-4.jpg",
    ],
    features: {
      longitude: "-122.03",
      latitude: "36.97",
      housing_median_age: "36",
      total_rooms: "1540",
      total_bedrooms: "280",
      population: "920",
      households: "270",
      median_income: "5.94",
      ocean_proximity: "NEAR OCEAN",
    },
  },
  {
    id: "bakersfield-grove",
    title: "Bakersfield Grove Lane",
    location: "Bakersfield, Inland",
    description:
      "Wide lots and newer households inland. A useful contrast when you compare income and ocean band.",
    beds: 3,
    baths: 2,
    sqft: 1720,
    ocean: "INLAND",
    rating: 4.3,
    reviews: 52,
    images: [
      "/houses/bakersfield-1.jpg",
      "/houses/bakersfield-2.jpg",
      "/houses/bakersfield-3.jpg",
      "/houses/fresno-1.jpg",
    ],
    features: {
      longitude: "-119.02",
      latitude: "35.37",
      housing_median_age: "18",
      total_rooms: "1800",
      total_bedrooms: "360",
      population: "1540",
      households: "370",
      median_income: "2.15",
      ocean_proximity: "INLAND",
    },
  },
  {
    id: "la-jolla-cove",
    title: "La Jolla Cove Loft",
    location: "La Jolla, Near Ocean",
    description:
      "A bright loft-style block near the cove. High median income and scarce lots in a near-ocean band.",
    beds: 2,
    baths: 2,
    sqft: 1420,
    ocean: "NEAR OCEAN",
    rating: 4.9,
    reviews: 141,
    images: [
      "/houses/lajolla-1.jpg",
      "/houses/lajolla-2.jpg",
      "/houses/lajolla-3.jpg",
      "/houses/lajolla-4.jpg",
    ],
    features: {
      longitude: "-117.27",
      latitude: "32.85",
      housing_median_age: "26",
      total_rooms: "980",
      total_bedrooms: "210",
      population: "540",
      households: "190",
      median_income: "11.4",
      ocean_proximity: "NEAR OCEAN",
    },
  },
];

export function getHouse(id: string): House | undefined {
  return HOUSES.find((house) => house.id === id);
}

export function searchHouses(query: string): House[] {
  const q = query.trim().toLowerCase();
  if (!q) return HOUSES;
  return HOUSES.filter((house) =>
    [house.title, house.location, house.ocean, house.description].join(" ").toLowerCase().includes(q),
  );
}
