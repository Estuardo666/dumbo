const img = (name: string) => `/sites/dumbo/img/${name}`;

/** Booking routes are out of scope for now; CTAs point here until the booking flow is built. */
export const BOOKING_HREF = "/booking";
/** Booking platform (Plataforma Dumbo) /book page; the hero widget sends its fields here as query params. */
export const PLATFORM_BOOK_URL = process.env.NEXT_PUBLIC_PLATFORM_BOOK_URL ?? "http://127.0.0.1:3001/book";

export const contact = {
  phone: "+1 (347) 844-4949",
  phoneHref: "tel:+13478444949",
  email: "info@dumbotravelluxury.com",
  whatsapp: "https://wa.me/13478444949",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/dumbotravelluxury" },
  { label: "Instagram", href: "https://www.instagram.com/dumbotravelluxury/" },
  { label: "TikTok", href: "https://www.tiktok.com/@dumbotravel" },
  { label: "Yelp", href: "https://www.yelp.com/biz/dumbo-travel-luxury-east-hampton" },
  { label: "WhatsApp", href: "https://wa.me/13478444949" },
] as const;

export const serviceMenu = [
  { label: "Manhattan rides", href: "/city-transfers" },
  { label: "Concerts & events", href: "/concerts-events" },
  { label: "Corporate transportation", href: "/corporate-transportation" },
  { label: "Scenic excursions", href: "/scenic-excursions" },
  { label: "Weddings, Birthdays & Special Events", href: "/weddings-birthdays-special-events" },
];

export const legalLinks = [
  { label: "Terms", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy-2" },
  { label: "Legal disclaimer", href: "/legal-disclaimer" },
  { label: "Payment methods", href: "/payment-methods" },
  { label: "Refund Policy", href: "/cancellation-and-refund-policy" },
];

export const heroCities = ["New York", "New Jersey", "Connecticut", "Long Island"];

export const homeServices = [
  { title: "Airport transfers", href: "/airport-transfers", image: img("airport-default-scaled.jpg") },
  { title: "Corporate transportation", href: "/corporate-transportation", image: img("Artboard-5.png") },
  { title: "Intercity rides", href: "/city-transfers", image: img("Artboard-5-copy-3s.png") },
  { title: "Concerts & events", href: "/concerts-events", image: img("Artboard-5-copy.png") },
  { title: "Scenic excursions", href: "/scenic-excursions", image: img("Artboard-5-copy-2-1.png") },
  { title: "Weddings, Birthdays, etc.", href: "/weddings-birthdays-special-events", image: img("Artboard-5-copy-3.png") },
];

export const fleet = [
  { name: "Mercedes Benz\nS Class", seats: "3", price: "From: $4/mile | $85/hour", note: "Within the limits of Manhattan", image: img("TRANSPARENT_cc_2025MBC100003_01_1280_190.png") },
  { name: "Cadillac Escalade ESV Premium Luxury", seats: "6", price: "From: 6.82/mile | $100/hour", note: "Within the limits of Manhattan", image: img("Cadillac-Escalade-ESV-Premium-Luxury-Platinum.png") },
  { name: "Lincoln Town\nCar Continental", seats: "3", price: "From: $4/mile | $85/hour", note: "Within the limits of Manhattan", image: img("lincoln-continental-town-car-sacramento-exterior.png") },
  { name: "Ford\nTransit", seats: "11-14", price: "From: $9.66/mile | $500/2 hours", note: "Minimum hourly booking: 2 hours", image: img("ford-transit-1024x680.png") },
  { name: "GMC\nYukon Denali", seats: "6", price: "From: 6.82/mile | $100/hour", note: "Within the limits of Manhattan", image: img("23yukon-header.png") },
  { name: "BMW\n540i", seats: "3", price: "From: $4/mile | $85/hour", note: "Within the limits of Manhattan", image: img("BMW-540i.webp") },
  { name: "Chevrolet\nSuburban", seats: "6", price: "From: 6.82/mile | $100/hour", note: "Within the limits of Manhattan", image: img("Chevrolet-Suburban-png.webp") },
  { name: "Mercedes-Benz\nSprinter Van", seats: "+15", price: "From: $9.66/mile | $500/2 hours", note: "Minimum hourly booking: 2 hours", image: img("Asset-15.png") },
  { name: "Toyota\nSienna", seats: "7", price: "From: 6.82/mile | $100/hour", note: "Book in advance | Wheelchair van passengers", image: img("Sienna-2.webp") },
];

export type ServicePage = {
  slug: string;
  metaTitle: string;
  eyebrow?: string;
  title: string;
  hero: string;
  heading: string;
  body: string[];
  bookingEyebrow: string;
  bookingTitle: string;
  bookingText: string;
  image?: string;
};

const stepsTitle = "Your premium driver\nin a few steps.";
const stepsText =
  "Booking your next trip has never been easier. Our online booking platform provides instant quotes and allows you to confirm your reservation at your convenience. 24/7, from anywhere.";
const eyebrow = "High-end private driver service";

export const servicePages: ServicePage[] = [
  {
    slug: "city-transfers",
    metaTitle: "City transfers",
    eyebrow,
    title: "City rides",
    hero: img("Discover-Scenic-Beauty-with-Comfort-Style.jpg"),
    heading: "Seamless Manhattan rides\nwith Dumbo Travel",
    body: [
      "For city transfers that redefine luxury and reliability, look no further than Dumbo Travel. Based in New York City, our premium transfer services extend far beyond the bustling metropolis, offering seamless transportation solutions to destinations across the United States. Whether you're traveling from New York to Connecticut, New Jersery, Long Island or any other major American city, Dumbo Travel ensures that your journey is not only smooth and efficient but also indulgent and comfortable.",
    ],
    bookingEyebrow: eyebrow,
    bookingTitle: stepsTitle,
    bookingText: stepsText,
  },
  {
    slug: "airport-transfers",
    metaTitle: "International Airport transfers",
    eyebrow,
    title: "Airport transfers",
    hero: img("airport-default-scaled.jpg"),
    heading: "Seamless Airport Transfers\nwith Dumbo Personal Drivers",
    body: [
      "Make airport transfers a breeze with Dumbo Travel. Our experienced personal drivers provide a seamless and luxurious experience for your airport transfers in New York City and beyond. Enjoy the convenience of our exclusive airport services, designed to make your travel hassle-free and unforgettable.",
    ],
    bookingEyebrow: eyebrow,
    bookingTitle: stepsTitle,
    bookingText: stepsText,
  },
  {
    slug: "corporate-transportation",
    metaTitle: "Corporate transportation",
    eyebrow,
    title: "Corporate transportation",
    hero: img("banner.webp"),
    heading: "Seamless Corporate Travel Solutions",
    body: [
      "At Dumbo Travel Luxury, we specialize in delivering a refined and dependable corporate transportation experience. Our skilled chauffeurs and premium fleet are dedicated to providing seamless, punctual service that meets the high standards of today’s business professionals. From airport pickups to important meetings, we ensure every detail is handled with care, so you and your team can focus on what matters most. Trust Dumbo Travel Luxury for corporate travel that enhances your productivity and peace of mind.",
    ],
    bookingEyebrow: eyebrow,
    bookingTitle: "Ready to elevate your corporate travel experience?",
    bookingText: "Book now and experience luxury, efficiency, and professionalism on every journey!",
  },
  {
    slug: "weddings-birthdays-special-events",
    metaTitle: "Weddings, Birthdays & Special Events",
    eyebrow,
    title: "Weddings, Birthdays & Special Events",
    hero: img("Weddings-Birthdays-Special-Events2.jpg"),
    heading: "Celebrate Life’s\nSpecial Moments in Luxury",
    body: [
      "Make your special day unforgettable with Dumbo Travel Luxury. From weddings to birthdays and milestone celebrations, we provide sophisticated, reliable transportation tailored to enhance your experience. Serving New York and New Jersey, our professional chauffeurs ensure timely arrivals and a comfortable, stylish journey for you and your guests. Trust us to handle the details, so you can focus on celebrating every moment with the people who matter most.",
    ],
    bookingEyebrow: eyebrow,
    bookingTitle: "Ready to celebrate in style?",
    bookingText: "Book now with Dumbo Travel Luxury and make every occasion extraordinary.",
  },
  {
    slug: "scenic-excursions",
    metaTitle: "Scenic excursions",
    eyebrow,
    title: "Scenic excursions",
    hero: img("Discover-Scenic-Beauty-with-Comfort-Style.jpg"),
    heading: "Discover Scenic Beauty\nwith Comfort & Style",
    body: [
      "Explore the breathtaking landscapes of New York and New Jersey with Dumbo Travel Luxury’s Scenic Excursions. From the iconic Hudson Valley to the charming beaches and wineries along the Jersey Shore, our experienced chauffeurs provide a comfortable, personalized experience for every journey. Sit back, relax, and enjoy the views as we handle the driving, making your scenic adventure both luxurious and unforgettable.",
    ],
    bookingEyebrow: eyebrow,
    bookingTitle: "Embark on a scenic journey in comfort!",
    bookingText: "Book now with Dumbo Travel Luxury and discover the beauty of New York and New Jersey in style.",
  },
  {
    slug: "concerts-events",
    metaTitle: "Concerts & events",
    eyebrow,
    title: "Concerts & events",
    hero: img("concerts-and-events.webp"),
    heading: "Arrive in Style at\nEvery Concert & Event",
    body: [
      "From iconic New York City venues to New Jersey’s top event destinations, Dumbo Travel Luxury offers premium transportation for all your concerts and special events. Avoid the stress of traffic and parking with our personalized chauffeur service, designed to deliver you right to the door in comfort and style. Whether it’s a concert, sports event, or exclusive gathering, let us handle the logistics so you can focus on enjoying every moment of your night out.",
    ],
    bookingEyebrow: eyebrow,
    bookingTitle: "Ready to make your night unforgettable?",
    bookingText: "Book now with Dumbo Travel Luxury and arrive in style!",
  },
  {
    slug: "private-airport-transfers",
    metaTitle: "Private Airport transfers",
    eyebrow,
    title: "Private airport transfers",
    hero: img("pivate-airport-transfer.webp"),
    heading: "Arrive in Style and Comfort",
    body: [
      "Make your journey to private airports seamless and luxurious with Dumbo Travel Luxury. Our exclusive transfer service ensures you arrive on time, relaxed, and in absolute comfort. Whether you’re catching a flight or returning, our professional chauffeurs and premium vehicles provide a stress-free, first-class experience from start to finish. Book your private airport transfer today and travel with confidence.",
    ],
    bookingEyebrow: eyebrow,
    bookingTitle: stepsTitle,
    bookingText: stepsText,
  },
  {
    slug: "pick-and-drop",
    metaTitle: "Pick and drop",
    eyebrow,
    title: "Pick and Drop",
    hero: img("Black-Car-Service-Melbourne-Chauffeur-4.webp"),
    heading: "Dumbo Travel offers safe and luxurious transportation services for you.",
    body: [
      "Enjoy the convenience of our door-to-door service. Our professional chauffeurs will pick up and drop off your guests at their preferred location, whether it's their home, hotel, office, or anywhere else.",
    ],
    bookingEyebrow: "Pick and drop",
    bookingTitle: stepsTitle,
    bookingText: stepsText,
  },
  {
    slug: "hourly-booking",
    metaTitle: "Hourly Booking",
    eyebrow,
    title: "Hourly Booking",
    hero: img("hourly-booking.jpg"),
    heading: "Hourly booking services\nfrom Dumbo Travel",
    body: [
      "In today's hectic world, time is precious. Whether you're a busy professional, a curious traveler, or simply someone looking to maximize your day, every hour matters. Dumbo Travel offers flexible hourly booking services, empowering you to make the most of your time in New York City, New Jersey, Connecticut and beyond.",
    ],
    bookingEyebrow: "Hourly booking",
    bookingTitle: stepsTitle,
    bookingText: stepsText,
  },
];

export type RidePage = {
  slug: string;
  metaTitle: string;
  title: string;
  hero: string;
  image: string;
  subheading?: string;
  body: string[];
};

export const ridePages: RidePage[] = [
  {
    slug: "airport-transfer-to-jfk-airport",
    metaTitle: "Airport transfer to JFK Airport",
    title: "Ride to JFK Airport",
    hero: img("JFK-Airport-scaled.webp"),
    image: img("JFK-Airport-scaled.webp"),
    subheading: "Why Choose Our JFK Driver Service?",
    body: [
      "In the fast-paced rhythm of New York, a smooth transition between destinations is more than just a convenience—it’s a game-changer. At Dumbo Travel Luxury, our JFK Car Service is carefully designed to provide a seamless, stress-free experience, ensuring you arrive punctually every time.",
      "What truly sets us apart? Our team of professional chauffeurs. Highly trained, they not only know the intricate details of the city’s layout but also prioritize your comfort and safety above all else. Combine this with our impeccably maintained fleet, ranging from sleek sedans to spacious SUVs, and you’ll experience a level of service unmatched in its dedication to excellence. Whether you’re heading to an important business meeting or embarking on a personal journey, our unwavering commitment is to deliver a travel experience defined by punctuality, luxury, and comfort.",
      "Choose Dumbo Travel Luxury, and elevate your journey to the standards you truly deserve.",
    ],
  },
  {
    slug: "statue-of-liberty-ride",
    metaTitle: "Statue of Liberty Ride",
    title: "Ride to Statue of Liberty",
    hero: img("estatua-de-la-libertad-turismo-083751.jpeg"),
    image: img("statue-of-liberty-nyc-usa_1476328154.jpeg"),
    body: [
      "Explore the iconic Statue of Liberty in style with Dumbo Travel’s premium chauffeur service. Enjoy a seamless ride from your location to the ferry, where you’ll embark on a journey to one of New York’s most famous landmarks. Our professional chauffeurs ensure a comfortable and timely experience, letting you focus on the adventure ahead. Book now and make your visit to the Statue of Liberty unforgettable with Dumbo Travel.",
    ],
  },
];

export const images = {
  homeHero: img("66226c7743f897c7db32c642_black-car-service-working-.webp"),
  homeAbout: img("IMG_6636.jpg"),
  insurance: img("insurance.jpg"),
  premiumCars: img("P90513796_highRes_rolls-royce-spectre.jpeg"),
  privateAirport: img("pivate-airport-transfer.webp"),
  aboutHero: img("banner.webp"),
  aboutSide: img("marrallisa-kreijkes-silverdrive-private-chauffeur-86-1.webp"),
  aboutInterior: img("IMG_4127-2.jpg"),
  texture: img("bg-003.png"),
  logo: img("logo.svg"),
};
