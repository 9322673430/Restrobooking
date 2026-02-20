import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const response = await axios.get(`${apiUrl}/restaurants`);
        setRestaurants(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching restaurants:', err);
        setError('Error fetching restaurants');
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="restaurant-list">
      <h2>Available Restaurants</h2>
      <div className="restaurant-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {restaurants.map((restaurant) => (
          <div key={restaurant.id} className="restaurant-card" style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px' }}>
            <img src={restaurant.image} alt={restaurant.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} />
            <h3>{restaurant.name}</h3>
            <p><strong>Cuisine:</strong> {restaurant.cuisine}</p>
            <p><strong>Price:</strong> {restaurant.priceRange}</p>
            <p><strong>Rating:</strong> {restaurant.rating} / 5</p>
            <p><strong>Address:</strong> {restaurant.address}</p>
            <button style={{ marginTop: '10px', padding: '8px 16px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;
