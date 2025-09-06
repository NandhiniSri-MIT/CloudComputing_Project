import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import './Frontpage.css';

const FrontPage = () => {
  const navigate = useNavigate();

  const images = [
    "https://imagesvc.meredithcorp.io/v3/mm/image?q=85&c=sc&poi=face&w=2000&h=1000&url=https:%2F%2Fstatic.onecms.io%2Fwp-content%2Fuploads%2Fsites%2F43%2F2020%2F04%2F11%2Ftot-sliders-2000.jpg",
    "https://tse1.mm.bing.net/th?id=OIP.g_aJJtyOZkdqjloNoCXvxAHaFj&pid=Api&P=0&h=180",
    "https://static.vecteezy.com/system/resources/previews/021/665/576/non_2x/delicious-grilled-chicken-cutout-png.png",
    "https://tse3.mm.bing.net/th?id=OIP.4Ln1n6OXWj23tdbHogqKYwHaE8&pid=Api&P=0&h=180",
    "https://tse4.mm.bing.net/th?id=OIP.PxJdN6q3Aw5kBugFkbdv7gHaE8&pid=Api&P=0&h=180",
    "https://tse1.mm.bing.net/th?id=OIP.OM_YQDFEEZ6NPj0XapYwFgHaEo&pid=Api&P=0&h=180",
    "https://tse3.mm.bing.net/th?id=OIP.GZfuBpRlXl_Iowji9P5mYwHaE8&pid=Api&P=0&h=180",
    "https://tse4.mm.bing.net/th?id=OIP.UJkjWLeadqMbyfyMBAcrmAHaDN&pid=Api&P=0&h=180",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <>
    <div className="front-page">
    <nav className="navbar">
  <div className="navbar-center">
    <h2 className="main-title">Foodie's Food Craving</h2>
    <p className="tagline">From the taste of nature</p>
  </div>
</nav>
  
      <div className="hero-section">
  <div className="arrow-container">
    <button className="carousel-btn left" onClick={prevSlide}><FaArrowLeft /></button>
  </div>

  <div className="image-container">
    <img src={images[currentIndex]} alt="Food Slide" className="carousel-image" />
  </div>

  <div className="arrow-container">
    <button className="carousel-btn right" onClick={nextSlide}><FaArrowRight /></button>
  </div>
</div>


       
      </div>

      <section className="about-us">
        <h2>About Us</h2>
        <p>We bring nature’s flavors to your plate. Handpicked ingredients, handcrafted recipies.</p>
      </section>

      <div className="button-group">
        <button onClick={() => navigate('/login')}>Login</button>
        <button onClick={() => navigate('/signup')}>Sign Up</button>
      </div>

      <footer>© 2025 Foodie's E-Commerce. All rights reserved.</footer>
      </>
  );
};

export default FrontPage;

