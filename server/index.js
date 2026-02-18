const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const restaurants = [
  {
    id: 1,
    name: "The Gourmet Kitchen",
    cuisine: "Italian",
    priceRange: "$$$",
    "rating": 4.5,
    address: "123 Main St, New York, NY 10001",
    location: { lat: 40.7128, lng: -74.0060 },
    image: "https://placehold.co/600x400?text=Italian+Food"
  },
  {
    id: 2,
    name: "Sushi World",
    cuisine: "Japanese",
    priceRange: "$$",
    "rating": 4.8,
    address: "456 Broadway, New York, NY 10012",
    location: { lat: 40.7228, lng: -74.0020 },
    image: "https://placehold.co/600x400?text=Sushi"
  },
   {
    id: 3,
    name: "Taco Fiesta",
    cuisine: "Mexican",
    priceRange: "$",
    "rating": 4.2,
    address: "789 5th Ave, New York, NY 10022",
    location: { lat: 40.7648, lng: -73.9720 },
    image: "https://placehold.co/600x400?text=Tacos"
  }
];

app.get('/', (req, res) => {
  res.send('Restaurant Booking API is running');
});

app.get('/api/restaurants', (req, res) => {
  res.json(restaurants);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
