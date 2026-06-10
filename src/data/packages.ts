export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  title: string;
  location: string;
  duration: string;
  price: string;
  image: string;
  description: string;
  highlights: string[];
  itinerary: ItineraryDay[];
}

export const packages: TourPackage[] = [
  {
    id: "goa-delight",
    title: "Goa Beach Delight",
    location: "Goa, India",
    duration: "4 Days / 3 Nights",
    price: "₹11,699",
    image:
      "/travelwise/packages/goapackage.jpg",
    description:
      "Enjoy sun-kissed beaches, vibrant nightlife, and Portuguese heritage in Goa.",
    highlights: [
      "Calangute & Baga Beach Visit",
      "North & South Goa Sightseeing",
      "Hotel Stay with Breakfast",
      "Airport Transfers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Goa",
        description:
          "Arrival at Goa airport/railway station. Transfer to hotel and relax. Evening free for beach visit and local market exploration.",
      },
      {
        day: 2,
        title: "North Goa Sightseeing",
        description:
          "Visit Calangute Beach, Baga Beach, Anjuna Beach, Fort Aguada and enjoy water sports activities.",
      },
      {
        day: 3,
        title: "South Goa Exploration",
        description:
          "Explore Basilica of Bom Jesus, Se Cathedral, Dona Paula, Miramar Beach and Mandovi River cruise.",
      },
      {
        day: 4,
        title: "Departure",
        description:
          "Breakfast at hotel and transfer to airport/railway station for return journey.",
      },
    ],
  },

  {
    id: "maldives-luxury",
    title: "Maldives Luxury Escape",
    location: "Maldives",
    duration: "5 Days / 4 Nights",
    price: "₹1,25,000",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    description:
      "Experience luxury water villas and crystal-clear lagoons.",
    highlights: [
      "Overwater Villa Stay",
      "All Inclusive Meals",
      "Snorkeling & Diving",
      "Sunset Cruise",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Resort Check-in",
        description:
          "Arrival by speedboat transfer. Welcome drink and leisure time.",
      },
      {
        day: 2,
        title: "Water Sports Adventure",
        description:
          "Snorkeling, scuba diving and optional water sports activities.",
      },
      {
        day: 3,
        title: "Island Exploration",
        description:
          "Guided island tour and sunset cruise experience.",
      },
      {
        day: 4,
        title: "Relaxation Day",
        description:
          "Enjoy spa session and private beach time.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Transfer to airport via speedboat.",
      },
    ],
  },
  {
    id: "goa-nighlife",
    title: "Goa Night Life",
    location: "Goa, India",
    duration: "4 Days / 3 Nights",
    price: "₹12,699",
    image:
      "/travelwise/packages/goanight.jpg",
    description:
      "Enjoy sun-kissed beaches, vibrant nightlife, and Portuguese heritage in Goa.",
    highlights: [
      "Calangute & Baga Beach Visit",
      "North & South Goa Sightseeing",
      "Hotel Stay with Breakfast",
      "Airport Transfers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Goa",
        description:
          "Arrival at Goa airport/railway station. Transfer to hotel and relax. Evening free for beach visit and local market exploration.",
      },
      {
        day: 2,
        title: "North Goa Sightseeing",
        description:
          "Visit Calangute Beach, Baga Beach, Anjuna Beach, Fort Aguada and enjoy water sports activities.",
      },
      {
        day: 3,
        title: "South Goa Exploration",
        description:
          "Explore Basilica of Bom Jesus, Se Cathedral, Dona Paula, Miramar Beach and Mandovi River cruise.",
      },
      {
        day: 4,
        title: "Departure",
        description:
          "Breakfast at hotel and transfer to airport/railway station for return journey.",
      },
    ],
  },
  {
    id: "tadoba-wildlife",
    title: "Tadoba Wildlife Safari",
    location: "India",
    duration: "5 Days / 4 Nights",
    price: "₹25,000",
    image:
      "/travelwise/packages/tadobasafari.jpg",
    description:
      "Experience luxury water villas and crystal-clear lagoons.",
    highlights: [
      "Overwater Villa Stay",
      "All Inclusive Meals",
      "Snorkeling & Diving",
      "Sunset Cruise",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Resort Check-in",
        description:
          "Arrival by speedboat transfer. Welcome drink and leisure time.",
      },
      {
        day: 2,
        title: "Water Sports Adventure",
        description:
          "Snorkeling, scuba diving and optional water sports activities.",
      },
      {
        day: 3,
        title: "Island Exploration",
        description:
          "Guided island tour and sunset cruise experience.",
      },
      {
        day: 4,
        title: "Relaxation Day",
        description:
          "Enjoy spa session and private beach time.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Transfer to airport via speedboat.",
      },
    ],
  },
  {
    id: "bhutan-highlights",
    title: "Bhutan Highlights",
    location: "Bhutan",
    duration: "8 Days / 7 Nights",
    price: "₹42,000",
    image:
      "/travelwise/packages/bhhighlight.jpg",
    description:
      "Experience luxury water villas and crystal-clear lagoons.",
    highlights: [
      "Overwater Villa Stay",
      "All Inclusive Meals",
      "Snorkeling & Diving",
      "Sunset Cruise",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Resort Check-in",
        description:
          "Arrival by speedboat transfer. Welcome drink and leisure time.",
      },
      {
        day: 2,
        title: "Water Sports Adventure",
        description:
          "Snorkeling, scuba diving and optional water sports activities.",
      },
      {
        day: 3,
        title: "Island Exploration",
        description:
          "Guided island tour and sunset cruise experience.",
      },
      {
        day: 4,
        title: "Relaxation Day",
        description:
          "Enjoy spa session and private beach time.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Transfer to airport via speedboat.",
      },
    ],
  },
  {
    id: "AmazingThailand",
    title: "Amazing Thailand",
    location: "Thailand",
    duration: "8 Days / 7 Nights",
    price: "₹36,000",
    image:
      "/travelwise/packages/thailand.jpg",
    description:
      "Experience luxury water villas and crystal-clear lagoons.",
    highlights: [
      "Overwater Villa Stay",
      "All Inclusive Meals",
      "Snorkeling & Diving",
      "Sunset Cruise",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Resort Check-in",
        description:
          "Arrival by speedboat transfer. Welcome drink and leisure time.",
      },
      {
        day: 2,
        title: "Water Sports Adventure",
        description:
          "Snorkeling, scuba diving and optional water sports activities.",
      },
      {
        day: 3,
        title: "Island Exploration",
        description:
          "Guided island tour and sunset cruise experience.",
      },
      {
        day: 4,
        title: "Relaxation Day",
        description:
          "Enjoy spa session and private beach time.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Transfer to airport via speedboat.",
      },
    ],
  },
];
