import React from 'react';
import './Bgimg.css';
import slider4 from '../images/slider4.png';

const Bgimg = () => {
  return (
    <div className="parallax-section">
      <div className="content">
        <img src={slider4} alt="Organic Shop Banner" className="responsive-img" />
        {/* <h1>Welcome to the Organic Shop</h1>
        <p>Scroll down to explore more...</p> */}
      </div>
    </div>
  );
};

export default Bgimg;
