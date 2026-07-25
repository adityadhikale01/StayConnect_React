// Sample listing data with images of unsplash 
const listings = [
{
title: "Luxury Beach Villa",
description: "Beautiful villa near the beach with a private pool and ocean view.",
image: [
{
url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
filename: "stayconnect/beach-villa"
}
],
price: 8500,
location: "Goa",
geometry: { type: "Point", coordinates: [74.124, 15.2993] },
country: "India",
category: "Beach",
maxGuests: 6,
features: ["WiFi", "Pool", "Kitchen"]
},
{
title: "Mountain Cabin Retreat",
description: "Cozy wooden cabin surrounded by mountains and pine forests.",
image: [
{
url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
filename: "stayconnect/mountain-cabin"
}
],
price: 4200,
location: "Manali",
geometry: { type: "Point", coordinates: [77.1892, 32.2432] },
country: "India",
category: "Mountain",
maxGuests: 4,
features: ["Fireplace", "WiFi", "Parking"]
},
{
title: "Modern City Apartment",
description: "Stylish apartment in the city center close to malls and cafes.",
image: [
{
url: "https://images.unsplash.com/photo-1494526585095-c41746248156",
filename: "stayconnect/city-apartment"
}
],
price: 3500,
location: "Mumbai",
geometry: { type: "Point", coordinates: [72.8777, 19.076] },
country: "India",
category: "Apartment",
maxGuests: 3,
features: ["WiFi", "Gym", "Elevator"]
},
{
title: "Lake View Cottage",
description: "Peaceful cottage overlooking a beautiful lake.",
image: [
{
url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
filename: "stayconnect/lake-cottage"
}
],
price: 5600,
location: "Udaipur",
geometry: { type: "Point", coordinates: [73.7125, 24.5854] },
country: "India",
category: "Lake",
maxGuests: 5,
features: ["Lake View", "Garden", "Breakfast"]
},
{
title: "Luxury Desert Camp",
description: "Luxury tents with cultural shows and camel safari.",
image: [
{
url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
filename: "stayconnect/desert-camp"
}
],
price: 6800,
location: "Jaisalmer",
geometry: { type: "Point", coordinates: [70.9083, 26.9157] },
country: "India",
category: "Camping",
maxGuests: 4,
features: ["Campfire", "Breakfast", "Safari"]
},
{
title: "Forest Tree House",
description: "Experience nature in a beautiful tree house.",
image: [
{
url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
filename: "stayconnect/tree-house"
}
],
price: 7200,
location: "Wayanad",
geometry: { type: "Point", coordinates: [76.132, 11.6854] },
country: "India",
category: "Nature",
maxGuests: 2,
features: ["Forest View", "WiFi", "Balcony"]
},
{
title: "Royal Heritage Haveli",
description: "Traditional haveli with royal interiors.",
image: [
{
url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
filename: "stayconnect/haveli"
}
],
price: 9000,
location: "Jaipur",
geometry: { type: "Point", coordinates: [75.7873, 26.9124] },
country: "India",
category: "Heritage",
maxGuests: 8,
features: ["Breakfast", "Pool", "Parking"]
},
{
title: "Hilltop Villa",
description: "Luxury villa with panoramic hill views.",
image: [
{
url: "https://images.unsplash.com/photo-1464890100898-a385f744067f",
filename: "stayconnect/hill-villa"
}
],
price: 7600,
location: "Ooty",
geometry: { type: "Point", coordinates: [76.6932, 11.4102] },
country: "India",
category: "Villa",
maxGuests: 6,
features: ["WiFi", "Garden", "BBQ"]
},
{
title: "Snow Peak Chalet",
description: "Warm chalet surrounded by snowy mountains.",
image: [
{
url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
filename: "stayconnect/chalet"
}
],
price: 8200,
location: "Gulmarg",
geometry: { type: "Point", coordinates: [74.3805, 34.0484] },
country: "India",
category: "Mountain",
maxGuests: 5,
features: ["Fireplace", "Heater", "WiFi"]
},
{
title: "Riverside Homestay",
description: "Comfortable homestay beside a peaceful river.",
image: [
{
url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
filename: "stayconnect/riverside"
}
],
price: 3100,
location: "Rishikesh",
geometry: { type: "Point", coordinates: [78.2676, 30.0869] },
country: "India",
category: "Homestay",
maxGuests: 4,
features: ["River View", "Breakfast", "Parking"]
},
{
title: "Luxury Penthouse",
description: "Premium penthouse with skyline views.",
image: [
{
url: "https://images.unsplash.com/photo-1484154218962-a197022b5858",
filename: "stayconnect/penthouse"
}
],
price: 12000,
location: "Bengaluru",
geometry: { type: "Point", coordinates: [77.5946, 12.9716] },
country: "India",
category: "Apartment",
maxGuests: 6,
features: ["Gym", "Pool", "WiFi"]
},
{
title: "Countryside Farmhouse",
description: "Relax in a peaceful farmhouse surrounded by greenery.",
image: [
{
url: "https://images.unsplash.com/photo-1460317442991-0ec209397118",
filename: "stayconnect/farmhouse"
}
],
price: 4800,
location: "Nashik",
geometry: { type: "Point", coordinates: [73.7898, 19.9975] },
country: "India",
category: "Farm Stay",
maxGuests: 8,
features: ["Garden", "Pets Allowed", "Parking"]
},
{
title: "Beachfront Studio",
description: "Compact studio with direct beach access.",
image: [
{
url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
filename: "stayconnect/beach-studio"
}
],
price: 3900,
location: "Pondicherry",
geometry: { type: "Point", coordinates: [79.8083, 11.9416] },
country: "India",
category: "Studio",
maxGuests: 2,
features: ["Beach View", "WiFi", "Kitchen"]
},
{
title: "Jungle Safari Lodge",
description: "Stay close to wildlife in this jungle lodge.",
image: [
{
url: "https://images.unsplash.com/photo-1448375240586-882707db888b",
filename: "stayconnect/jungle-lodge"
}
],
price: 6100,
location: "Jim Corbett",
geometry: { type: "Point", coordinates: [78.7747, 29.53] },
country: "India",
category: "Safari",
maxGuests: 5,
features: ["Safari", "Breakfast", "Parking"]
},
{
title: "Luxury Houseboat",
description: "Experience life on the serene backwaters.",
image: [
{
url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
filename: "stayconnect/houseboat"
}
],
price: 9500,
location: "Alleppey",
geometry: { type: "Point", coordinates: [76.3388, 9.4981] },
country: "India",
category: "Houseboat",
maxGuests: 4,
features: ["Meals", "Lake View", "AC"]
},
{
title: "Cliffside Cottage",
description: "Cozy cottage with breathtaking valley views.",
image: [
{
url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
filename: "stayconnect/cliff-cottage"
}
],
price: 5400,
location: "Munnar",
geometry: { type: "Point", coordinates: [77.0595, 10.0889] },
country: "India",
category: "Cottage",
maxGuests: 4,
features: ["Balcony", "WiFi", "Parking"]
},
{
title: "Eco Bamboo Hut",
description: "Sustainable bamboo hut in the middle of nature.",
image: [
{
url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
filename: "stayconnect/bamboo-hut"
}
],
price: 2700,
location: "Meghalaya",
geometry: { type: "Point", coordinates: [91.3662, 25.467] },
country: "India",
category: "Eco Stay",
maxGuests: 2,
features: ["Nature", "Breakfast", "Garden"]
},
{
title: "Luxury Palace Stay",
description: "Experience royal living in a converted palace.",
image: [
{
url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
filename: "stayconnect/palace"
}
],
price: 15000,
location: "Udaipur",
geometry: { type: "Point", coordinates: [73.7125, 24.5854] },
country: "India",
category: "Palace",
maxGuests: 8,
features: ["Pool", "Spa", "Restaurant"]
},
{
title: "Island Resort Villa",
description: "Private villa surrounded by crystal-clear waters.",
image: [
{
url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
filename: "stayconnect/island-villa"
}
],
price: 14000,
location: "Andaman",
geometry: { type: "Point", coordinates: [92.6586, 11.7401] },
country: "India",
category: "Resort",
maxGuests: 6,
features: ["Private Beach", "Pool", "WiFi"]
},
{
title: "Historic Fort Stay",
description: "Spend the night in a restored historic fort.",
image: [
{
url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2",
filename: "stayconnect/fort-stay"
}
],
price: 11000,
location: "Jodhpur",
geometry: { type: "Point", coordinates: [73.0243, 26.2389] },
country: "India",
category: "Heritage",
maxGuests: 6,
features: ["Restaurant", "Guide", "Parking"]
}

];

export default listings;
