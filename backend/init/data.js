const listings = [
  {
    title: "Luxury Beach Villa",
    description: "Private villa with stunning ocean views and a swimming pool.",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
    price: 8500,
    location: "Goa",
    country: "India",
    category: "Villa",
    maxGuests: 8,
    features: ["Pool", "WiFi", "Kitchen", "Parking"],
  },

  {
    title: "Cozy Mountain Cabin",
    description: "Peaceful wooden cabin surrounded by nature.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b",
    price: 3200,
    location: "Manali",
    country: "India",
    category: "Cabin",
    maxGuests: 4,
    features: ["Fireplace", "WiFi"],
  },

  {
    title: "Modern City Apartment",
    description: "Luxury apartment in the heart of Mumbai.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    price: 5200,
    location: "Mumbai",
    country: "India",
    category: "Apartment",
    maxGuests: 5,
    features: ["Gym", "Parking", "WiFi"],
  },

  {
    title: "Lake View Cottage",
    description: "Beautiful cottage overlooking the lake.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    price: 4100,
    location: "Udaipur",
    country: "India",
    category: "Cottage",
    maxGuests: 6,
    features: ["Lake View", "Garden", "WiFi"],
  },

  {
    title: "Royal Heritage Haveli",
    description: "Traditional Rajasthani haveli with modern comforts.",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    price: 6800,
    location: "Jaipur",
    country: "India",
    category: "Heritage",
    maxGuests: 7,
    features: ["Breakfast", "Parking", "WiFi"],
  },

  {
    title: "Tea Garden Retreat",
    description: "Wake up to lush tea plantations.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    price: 3500,
    location: "Munnar",
    country: "India",
    category: "Resort",
    maxGuests: 4,
    features: ["Garden", "Mountain View"],
  },

  {
    title: "Backwater Houseboat",
    description: "Experience Kerala's famous backwaters.",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 9000,
    location: "Alleppey",
    country: "India",
    category: "Houseboat",
    maxGuests: 6,
    features: ["Breakfast", "Boat Ride"],
  },

  {
    title: "Snow Peak Chalet",
    description: "Scenic chalet with Himalayan views.",
    image:
      "https://images.unsplash.com/photo-1464146072230-91cabc968266",
    price: 6200,
    location: "Shimla",
    country: "India",
    category: "Chalet",
    maxGuests: 5,
    features: ["Fireplace", "Mountain View"],
  },

  {
    title: "Beachside Cottage",
    description: "Relaxing stay just steps from the beach.",
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2",
    price: 4500,
    location: "Pondicherry",
    country: "India",
    category: "Cottage",
    maxGuests: 4,
    features: ["Beach Access", "WiFi"],
  },

  {
    title: "Luxury Penthouse",
    description: "Skyline views with premium amenities.",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858",
    price: 12000,
    location: "Bengaluru",
    country: "India",
    category: "Apartment",
    maxGuests: 6,
    features: ["Gym", "Pool", "Parking"],
  },

  {
    title: "Forest Treehouse",
    description: "Unique stay in the middle of the forest.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    price: 5600,
    location: "Wayanad",
    country: "India",
    category: "Treehouse",
    maxGuests: 3,
    features: ["Forest View", "Breakfast"],
  },

  {
    title: "Luxury Desert Camp",
    description: "Experience the beauty of the Thar Desert.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    price: 4800,
    location: "Jaisalmer",
    country: "India",
    category: "Camp",
    maxGuests: 4,
    features: ["Campfire", "Breakfast"],
  },

  {
    title: "Riverside Villa",
    description: "Luxury villa beside the river.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    price: 7400,
    location: "Rishikesh",
    country: "India",
    category: "Villa",
    maxGuests: 7,
    features: ["River View", "Yoga Deck"],
  },

  {
    title: "Hilltop Homestay",
    description: "Perfect getaway with panoramic mountain views.",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233",
    price: 2700,
    location: "Darjeeling",
    country: "India",
    category: "Homestay",
    maxGuests: 3,
    features: ["Breakfast", "Mountain View"],
  },

  {
    title: "Luxury Farmhouse",
    description: "Peaceful countryside experience.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    price: 6900,
    location: "Nashik",
    country: "India",
    category: "Farm Stay",
    maxGuests: 8,
    features: ["Pool", "Garden"],
  },

  {
    title: "Ocean View Apartment",
    description: "Wake up to beautiful sea views.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156",
    price: 5300,
    location: "Kochi",
    country: "India",
    category: "Apartment",
    maxGuests: 4,
    features: ["Sea View", "WiFi"],
  },

  {
    title: "Coffee Estate Bungalow",
    description: "Stay amidst lush coffee plantations.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    price: 4200,
    location: "Coorg",
    country: "India",
    category: "Bungalow",
    maxGuests: 5,
    features: ["Garden", "Breakfast"],
  },

  {
    title: "Luxury Palace Stay",
    description: "Live like royalty for a night.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 15000,
    location: "Udaipur",
    country: "India",
    category: "Palace",
    maxGuests: 10,
    features: ["Pool", "Spa", "Fine Dining"],
  },

  {
    title: "Eco Bamboo Hut",
    description: "Sustainable stay surrounded by nature.",
    image:
      "https://images.unsplash.com/photo-1464890100898-a385f744067f",
    price: 2900,
    location: "Meghalaya",
    country: "India",
    category: "Eco Stay",
    maxGuests: 2,
    features: ["Nature Walk", "Breakfast"],
  },

  {
    title: "Island Beach Resort",
    description: "Crystal clear water and white sandy beaches.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    price: 9800,
    location: "Andaman",
    country: "India",
    category: "Resort",
    maxGuests: 6,
    features: ["Beach", "Pool", "Water Sports"],
  },
  {
    title: "Sunset Cliff Cottage",
    description: "A peaceful cliffside cottage with breathtaking sunset views over the Arabian Sea.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    price: 5800,
    location: "Varkala",
    country: "India",
    category: "Cottage",
    maxGuests: 4,
    features: ["Sea View", "WiFi", "Balcony", "Parking"],
},

{
    title: "Royal Desert Haveli",
    description: "Traditional haveli offering an authentic Rajasthani experience.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    price: 7200,
    location: "Jodhpur",
    country: "India",
    category: "Heritage",
    maxGuests: 6,
    features: ["Breakfast", "Courtyard", "WiFi"],
},

{
    title: "Valley View Chalet",
    description: "Luxury chalet overlooking the beautiful Kashmir valley.",
    image: "https://images.unsplash.com/photo-1464146072230-91cabc968266",
    price: 8900,
    location: "Srinagar",
    country: "India",
    category: "Chalet",
    maxGuests: 5,
    features: ["Mountain View", "Fireplace", "WiFi"],
},

{
    title: "Tea Estate Villa",
    description: "Elegant villa surrounded by lush tea plantations.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    price: 6100,
    location: "Ooty",
    country: "India",
    category: "Villa",
    maxGuests: 6,
    features: ["Garden", "Bonfire", "Breakfast"],
},

{
    title: "Lakeside Homestay",
    description: "Relax by the serene Naini Lake in this charming homestay.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    price: 3400,
    location: "Nainital",
    country: "India",
    category: "Homestay",
    maxGuests: 4,
    features: ["Lake View", "WiFi", "Parking"],
},

{
    title: "Luxury Riverside Camp",
    description: "Glamping experience beside the Ganges with adventure activities.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    price: 4300,
    location: "Rishikesh",
    country: "India",
    category: "Camp",
    maxGuests: 3,
    features: ["Campfire", "Rafting", "Breakfast"],
},

{
    title: "Colonial Hill Bungalow",
    description: "Beautiful colonial bungalow nestled in the Nilgiri Hills.",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233",
    price: 5200,
    location: "Coonoor",
    country: "India",
    category: "Bungalow",
    maxGuests: 5,
    features: ["Garden", "Fireplace", "WiFi"],
},

{
    title: "Spice Plantation Retreat",
    description: "Stay amidst aromatic spice plantations in Kerala.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    price: 3900,
    location: "Thekkady",
    country: "India",
    category: "Farm Stay",
    maxGuests: 4,
    features: ["Nature Walk", "Breakfast", "Parking"],
},

{
    title: "Island Eco Resort",
    description: "Eco-friendly cottages surrounded by pristine beaches and coral reefs.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    price: 9600,
    location: "Lakshadweep",
    country: "India",
    category: "Resort",
    maxGuests: 4,
    features: ["Beach Access", "Snorkeling", "WiFi"],
},

{
    title: "Skyline Studio Apartment",
    description: "Modern studio apartment close to Hyderabad's IT hub.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858",
    price: 3600,
    location: "Hyderabad",
    country: "India",
    category: "Apartment",
    maxGuests: 2,
    features: ["Workspace", "WiFi", "Gym"],
}
];

export default listings;