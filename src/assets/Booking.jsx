import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Bookingpage.css';
import axios from 'axios'

const foodItems = [
  { name: 'Pasta Primavera', price: 750, origin: 'Italy', speciality: 'Loaded with veggies', img: 'https://tse2.mm.bing.net/th?id=OIP.aHtFIDPbhylMJ27uGWUKngHaJQ&pid=Api&P=0&h=180' },
  { name: 'Sushi Roll', price: 400, origin: 'Japan', speciality: 'Fresh salmon & avocado', img: 'https://tse1.mm.bing.net/th?id=OIP.O1HGvA_-Ut4WlrcuMc3K5wHaE6&pid=Api&P=0&h=180' },
  { name: 'Tacos', price: 800, origin: 'Mexico', speciality: 'Spicy & crunchy', img: 'https://tse1.mm.bing.net/th?id=OIP.pelK9k5ccm6GNDcM6fEozQHaE8&pid=Api&P=0&h=180' },
  { name: 'Biryani', price: 300, origin: 'India', speciality: 'Aromatic & flavorful', img: 'https://tse3.mm.bing.net/th?id=OIP.3soEN0Hvo4ZqQQnKxin_HAHaHa&pid=Api&P=0&h=180' },
  { name: 'Paneer Tikka', price: 920, origin: 'India', speciality: 'Grilled cottage cheese with spices', img: 'https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg' },
  { name: 'Ramen Bowl', price: 350, origin: 'Japan', speciality: 'Savory broth with noodles & toppings', img: 'https://tse4.mm.bing.net/th?id=OIP.P-r_X39DRgHz5OxOAGnLjgHaHa&pid=Api&P=0&h=180' },
  { name: 'Shawarma Wrap', price: 570, origin: 'Middle East', speciality: 'Spiced meat in pita bread', img: 'https://tse1.mm.bing.net/th?id=OIP.hPCFJrc1xpW58J1xIMxZ_wHaHa&pid=Api&P=0&h=180' },
  { name: 'Tacos al Pastor', price: 980, origin: 'Mexico', speciality: 'Pork, pineapple, and salsa', img: 'https://tse3.mm.bing.net/th?id=OIP.y-dXCFWoMM_DmNI5tfyiHgHaE8&pid=Api&P=0&h=180' },
  { name: 'Lasagna', price: 720, origin: 'Italy', speciality: 'Layered pasta with cheese & sauce', img: 'https://tse3.mm.bing.net/th?id=OIP.VyAzubaFqlNdzW4EAQar6AHaEc&pid=Api&P=0&h=180' },
  { name: 'Falafel Bowl', price: 860, origin: 'Middle East', speciality: 'Crispy chickpea balls with hummus', img: 'https://tse1.mm.bing.net/th?id=OIP.6yExe9hgrBwHI5oJ3lLk_wHaHD&pid=Api&P=0&h=180' },
];

const BookingPage = () => {
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState(500);
  const [selectedItems, setSelectedItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0); // 🔥 You missed this in your code!
  const navigate = useNavigate();
  const [showSuccessMsg, setShowSuccessMsg] = useState(false);
 

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
  
    if (email) {
      fetch(`http://localhost:5000/cart/${email}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setCart(data);
            calculateTotal(data);
          }
        })
        .catch(err => {
          console.error('Failed to fetch cart:', err);
        });
    }
  }, []);

  const handleSelect = (item) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter((i) => i !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const addSelectedToCart = async () => {
    const updatedCart = [...cart];
    const email = localStorage.getItem('userEmail');
  
    selectedItems.forEach(item => {
      const existing = updatedCart.find(i => i.name === item.name);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        updatedCart.push({ ...item, quantity: 1 });
      }
    });
  
    setCart(updatedCart);
    calculateTotal(updatedCart);
    setIsCartVisible(true);
    setSelectedItems([]);
  
    try {
      await axios.post('http://localhost:5000/cart', {
        email,
        cart: updatedCart.map(({ img, ...rest }) => rest), // omit img
      });
    } catch (err) {
      console.error('Failed to save cart:', err);
      alert('Failed to save cart. Please try again.');
      setIsCartVisible(false);
    }
  };
  const calculateTotal = (items) => {
    const total = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setTotalAmount(total);
  };

  const closeCart = async () => {
    const email = localStorage.getItem('userEmail');
  
    try {
      await axios.post('http://localhost:5000/cart', {
        email,
        cart: cart.map(({ img, ...rest }) => rest),
      });
  
      alert('Purchase successful!');
      setIsCartVisible(false);
    } catch (error) {
      console.error('Buy Now error:', error);
      alert('An error occurred while purchasing.');
      setIsCartVisible(false);
    }
  };

  const increaseQuantity = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity = (updatedCart[index].quantity || 1) + 1;
    setCart(updatedCart);
    calculateTotal(updatedCart);
  };

  const decreaseQuantity = (index) => {
    const updatedCart = [...cart];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      setCart(updatedCart);
      calculateTotal(updatedCart);
    }
  };

  const filteredItems = foodItems.filter(
    item => item.name.toLowerCase().includes(search.toLowerCase()) && item.price <= priceRange
  );

  return (
    <>
      <header className="header">
        <div className="title-wrapper">
          <h1 className="main-title">Foodie's Food Craving</h1>
          <p className="tagline">From the taste of nature</p>
        </div>
      </header>

      <div className="booking-page">
        <div className="menu-header">
          <h2>Explore Our Menu</h2>
          <div className="menu-buttons">
            <button onClick={() => navigate('/about')} className="small-nav-btn">About Us</button>
            <button onClick={() => navigate('/faq')} className="small-nav-btn">FAQ's</button>
          </div>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search food name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <div className="price-range">
            <label>Max Price: ₹{priceRange}</label>
            <input
              type="range"
              min="300"
              max="1000"
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="food-grid">
          {filteredItems.map((item, index) => (
            <div key={index} className="food-card">
              <img src={item.img} alt={item.name} />
              <div className="food-info">
                <div className="checkbox-area">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item)}
                    onChange={() => handleSelect(item)}
                  />
                  <label>Select</label>
                </div>
                <h3>{item.name}</h3>
                <p><strong>Price:</strong> ₹{item.price}</p>
                <p><strong>Origin:</strong> {item.origin}</p>
                <p><strong>Speciality:</strong> {item.speciality}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <button onClick={addSelectedToCart} className="add-to-cart-btn">
            Add Selected Items to Cart
          </button>
        </div>

        {isCartVisible && (
          <div className="cart-modal">
            <div className="cart-content">
              <h3>Items in Cart</h3>
              <ul>
                {cart.map((item, index) => (
                  <li key={index}>
                    <h4>{item.name}</h4>
                    <p>Price: ₹{item.price}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button onClick={() => decreaseQuantity(index)}>-</button>
                      <span>{item.quantity || 1}</span>
                      <button onClick={() => increaseQuantity(index)}>+</button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="cart-total">
                <h4>Total Amount: ₹{totalAmount}</h4>
              </div>
              <button onClick={closeCart} className="close-cart-btn">Buy Now</button>
              {showSuccessMsg && (
  <div className="order-success-msg">
    ✅ Thank you for your order! We’re preparing your food. 🍽️
  </div>
)}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default BookingPage;
