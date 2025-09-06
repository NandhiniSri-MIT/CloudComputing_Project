import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FrontPage.css';

const FrontPage = () => {
  const navigate = useNavigate();

  const images = [
    "https://insanelygoodrecipes.com/wp-content/uploads/2022/10/Homemade-Vegan-Mexican-Beef-Tacos-with-Herbs.jpg",
    "https://i.ytimg.com/vi/o8lDCY2_jyw/maxresdefault.jpg",
    "https://thumbs.dreamstime.com/b/fried-fish-plate-image-47239972.jpg",
    "https://img.delicious.com.au/AokIhj0_/w1200/del/2015/10/tiger-prawns-with-chermoula-butter-23662-1.jpg",
    "https://spicecravings.com/wp-content/uploads/2020/12/Paneer-kathi-Roll-Featured-1.jpg",
    "https://i.ytimg.com/vi/Vfh2bX28-ww/maxresdefault.jpg",
    "https://imagesvc.meredithcorp.io/v3/mm/image?q=85&c=sc&poi=face&w=2000&h=1000&url=https:%2F%2Fstatic.onecms.io%2Fwp-content%2Fuploads%2Fsites%2F43%2F2020%2F04%2F11%2Ftot-sliders-2000.jpg",
    
    "https://static.vecteezy.com/system/resources/previews/021/665/576/non_2x/delicious-grilled-chicken-cutout-png.png",
  
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <div className="front-page">
      <nav className="navbar">
        <div className="navbar-center">
          <h2 className="main-title">Foodie's Food Craving</h2>
          <p className="tagline">From the taste of nature</p>
        </div>
      </nav>

      <div className="hero-section">
        <div className="arrow-container">
          <button className="carousel-btn left" onClick={prevSlide}>&lt;</button>
        </div>
        <div className="image-container">
          <img src={images[currentIndex]} alt="Food Slide" className="carousel-image" />
        </div>
        <div className="arrow-container">
          <button className="carousel-btn right" onClick={nextSlide}>&gt;</button>
        </div>
      </div>

      <section className="about-us">
        <h2>About Us</h2>
        <p>We bring nature’s flavors to your plate. Handpicked ingredients, handcrafted recipes.</p>
      </section>

      <section className="featured-items">
  <h2>Featured Items</h2>
  <div className="featured-grid">
    {images.slice(0, 4).map((img, index) => (
      <div className="featured-card" key={index}>
        <img src={img} alt={`Featured ${index}`} />
        <h3>Special Dish {index + 1}</h3>
        <p>Origin: Nature's Kitchen</p>
        <p>Price: ₹{200 + index * 50}</p>
        <div className="info-overlay">
          <div className="rating">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < 4 ? 'filled' : ''}>★</span>
            ))}
          </div>
          <p className="speciality">Specialty: Authentic flavors, freshly prepared!</p>
        </div>
      </div>
    ))}
  </div>
</section>



      <section className="testimonials-section">
        <h2>Customer's Love</h2>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <p>"Absolutely delicious! All the featured-items must be tried."</p>
            <span>- Priya R.</span>
          </div>
          <div className="testimonial-card">
            <p>"Natural flavors, fresh ingredients. I order every week!"</p>
            <span>- Arjun M.</span>
          </div>
          <div className="testimonial-card">
            <p>"Affordable, tasty, and quick delivery. What more can I ask for?"</p>
            <span>- Neha D.</span>
          </div>
        </div>
      </section>

      <div className="button-group">
        <button onClick={() => navigate('/login')}>Login</button>
        <button onClick={() => navigate('/signup')}>Sign Up</button>
      </div>

      <footer>© 2025 Foodie's E-Commerce. All rights reserved.</footer>
    </div>
  );
};

export default FrontPage;
