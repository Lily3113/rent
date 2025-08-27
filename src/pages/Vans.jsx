import React from 'react';
import './Vans.css';

const Vans = () => {
  const vans = [
    {
      id: 1,
      name: 'Modest Explorer',
      price: 60,
      imageUrl: '/images/modest-explorer.png', // Assuming you have an image at /public/images/modest-explorer.png
    },
    {
      id: 2,
      name: 'Beach Bum',
      price: 80,
      imageUrl: '/images/beach-bum.png', // Assuming you have an image at /public/images/beach-bum.png
    },
    {
      id: 3,
      name: 'Green Wonder',
      price: 70,
      imageUrl: '/images/green-wonder.png', // Assuming you have an image at /public/images/green-wonder.png
    },
  ];

  return (
    <div className="host-vans-container">
      <h2 className="listed-vans-heading">Your listed vans</h2>
      <div className="vans-list">
        {vans.map((van) => (
          <div key={van.id} className="van-card">
            <img src={van.imageUrl} alt={van.name} className="van-image" />
            <div className="van-details">
              <h3 className="van-name">{van.name}</h3>
              <p className="van-price">${van.price}/day</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vans;