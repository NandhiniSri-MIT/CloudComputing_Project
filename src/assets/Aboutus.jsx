import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import './aboutUs.css';

const AboutPage = () => {
  const navigate = useNavigate();

  const foundersImages = [
    "https://st2.depositphotos.com/1029150/9319/i/950/depositphotos_93194260-stock-photo-indian-woman-chef.jpg",
    "https://tse1.mm.bing.net/th?id=OIP.B-nwopJh6WPebN0FOW0_rwEyDM&pid=Api&P=0&h=180",
    
    "https://tse2.mm.bing.net/th?id=OIP.BT9Snrs8WYKfz6e1q_QS5QHaE7&pid=Api&P=0&h=180",

    "https://i.pinimg.com/736x/1f/bf/9d/1fbf9d77e96d8e3d2033f1fee8d9ed86--north-korea-korean.jpg",
    "https://tse4.mm.bing.net/th?id=OIP.oJ9A60hfk81srMR7CBPl_AHaHa&pid=Api&P=0&h=180",
    "https://images.hindustantimes.com/rf/image_size_800x600/HT/p2/2016/03/04/Pictures/_ea51e8da-e1f0-11e5-9948-13623a58218c.jpg",
    "https://dm0qx8t0i9gc9.cloudfront.net/thumbnails/video/rS5r4eB/1407304_thumbnail-1080_01.png",

    "https://tse4.mm.bing.net/th?id=OIP.cs8w2Cqe_rbwroWs4QQCoAHaFR&pid=Api&P=0&h=180",
    "https://static.toiimg.com/thumb/msid-96757126,imgsize-73668,width-400,resizemode-4/96757126.jpg",
    "http://www.hindustantimes.com/rf/image_size_960x540/HT/p2/2016/12/03/Pictures/_79590956-b945-11e6-b854-09f15e20805e.jpg",

  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? foundersImages.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === foundersImages.length - 1 ? 0 : currentIndex + 1);
  };

  return (
  <>

<header className="header">
        <div className="title-wrapper">
          <h1 className="main-title">Foodie's Food Craving</h1>
          <p className="tagline">From the taste of nature</p>
      
        <button onClick={() => navigate('/')} className="small-nav-btn">Home</button>
          <button onClick={() => navigate('/faq')} className="small-nav-btn">FAQ's</button>
          </div>
      </header>
  
    {}
    <div className="visionaries-title">
      <h2 className="carousel-title">Our Culinary Visionaries</h2>
      <p className="founder-caption">
        The proud minds behind tradition and taste
      </p>
    </div>
  
    {}
    
    <div className="carousel-wrapper">
      <button className="carousel-arrow left" onClick={prevSlide}>
        &lt;
      </button>
      <div className="carousel-image-container">
        <img
          src={foundersImages[currentIndex]}
          alt="Founder"
          className="carousel-image"
        />
      </div>
      <button className="carousel-arrow right" onClick={nextSlide}>
        &gt;
      </button>
    </div>
  
    {}
    <section className="about-us">
      <h2>About Us</h2>
      <p>
        We are <strong>Nandhini Sri</strong> and team — passionate culinary artisans
        dedicated to bringing authentic flavors and wholesome experiences.
      </p>
      <p>
        Our secret lies in handpicked ingredients, eco-friendly preparation, and
        an unshakeable love for good food. Our founders built this venture with
        the belief that food should nourish the soul as much as it delights the
        palate.
      </p>
    </section>
  
    {}
    <footer>© 2025 Foodie's E-Commerce. All rights reserved.</footer>
 
 </>
  
  );
};

export default AboutPage;
