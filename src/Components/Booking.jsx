import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Bookingpage.css';

const foodItems = [
  { name: 'Pasta Primavera', price: '₹250', origin: 'Italy', speciality: 'Loaded with veggies', img: 'https://tse2.mm.bing.net/th?id=OIP.aHtFIDPbhylMJ27uGWUKngHaJQ&pid=Api&P=0&h=180' },
  { name: 'Sushi Roll', price: '₹400', origin: 'Japan', speciality: 'Fresh salmon & avocado', img: 'https://tse1.mm.bing.net/th?id=OIP.O1HGvA_-Ut4WlrcuMc3K5wHaE6&pid=Api&P=0&h=180' },
  { name: 'Tacos', price: '₹220', origin: 'Mexico', speciality: 'Spicy & crunchy', img: 'https://tse1.mm.bing.net/th?id=OIP.pelK9k5ccm6GNDcM6fEozQHaE8&pid=Api&P=0&h=180' },
  { name: 'Biryani', price: '₹300', origin: 'India', speciality: 'Aromatic & flavorful', img: 'https://tse3.mm.bing.net/th?id=OIP.3soEN0Hvo4ZqQQnKxin_HAHaHa&pid=Api&P=0&h=180' },
  { name: 'Paneer Tikka', price: '₹280', origin: 'India', speciality: 'Grilled cottage cheese with spices', img: 'https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg' },
{ name: 'Ramen Bowl', price: '₹350', origin: 'Japan', speciality: 'Savory broth with noodles & toppings', img: 'https://tse4.mm.bing.net/th?id=OIP.P-r_X39DRgHz5OxOAGnLjgHaHa&pid=Api&P=0&h=180' },
{ name: 'Shawarma Wrap', price: '₹200', origin: 'Middle East', speciality: 'Spiced meat in pita bread', img: 'https://tse1.mm.bing.net/th?id=OIP.hPCFJrc1xpW58J1xIMxZ_wHaHa&pid=Api&P=0&h=180' },
{ name: 'Tacos al Pastor', price: '₹240', origin: 'Mexico', speciality: 'Pork, pineapple, and salsa', img: 'https://tse3.mm.bing.net/th?id=OIP.y-dXCFWoMM_DmNI5tfyiHgHaE8&pid=Api&P=0&h=180' },
{ name: 'Lasagna', price: '₹320', origin: 'Italy', speciality: 'Layered pasta with cheese & sauce', img: 'https://tse3.mm.bing.net/th?id=OIP.VyAzubaFqlNdzW4EAQar6AHaEc&pid=Api&P=0&h=180' },
{ name: 'Falafel Bowl', price: '₹260', origin: 'Middle East', speciality: 'Crispy chickpea balls with hummus', img: 'https://tse1.mm.bing.net/th?id=OIP.6yExe9hgrBwHI5oJ3lLk_wHaHD&pid=Api&P=0&h=180' },

]

const BookingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="booking-page">
  <div className="menu-header">
        <h2>Explore Our Menu</h2>
        <div className="menu-buttons">
          <button onClick={() => navigate('/about')} className="small-nav-btn">About Us</button>
          <button onClick={() => navigate('/faq')} className="small-nav-btn">FAQ's</button>
        </div>
      </div>
      <div className="food-grid">
        {foodItems.map((item, index) => (
          <div key={index} className="food-card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p><strong>Price:</strong> {item.price}</p>
            <p><strong>Origin:</strong> {item.origin}</p>
            <p><strong>Speciality:</strong> {item.speciality}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingPage;
