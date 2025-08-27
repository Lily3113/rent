import React from 'react';
import { Link } from 'react-router-dom';
import './Intro.css';

const Intro = () => {
  return (
    <div className="intro-container">
      <div className="intro-content">
        <h1 className="intro-heading">You got the travel plans, we got the travel vans.</h1>
        <p className="intro-text">
          Add adventure to your life by joining the #vanlife movement. <br />
          Rent the perfect van to make your perfect road trip.
        </p>
        <Link to="/vans" className="intro-button">
          Find your van
        </Link>
      </div>
    </div>
  );
};

export default Intro;