import React, { useState } from 'react';
import './FaqPage.css';
import { useNavigate } from 'react-router-dom';

const FaqPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const navigate = useNavigate(); 

  const faqs = [
    {
      question: 'What is Foodie E-Commerce?',
      answer: 'Foodie E-Commerce is an online platform that offers a wide variety of authentic, handcrafted dishes delivered fresh to your doorstep.'
    },
    {
      question: 'How can I place an order?',
      answer: 'You can browse our menu on the Booking page, choose your items, and proceed to checkout to complete your order.'
    },
    {
      question: 'Do you provide vegetarian or vegan options?',
      answer: 'Yes, we offer a range of vegetarian and vegan-friendly dishes clearly marked in the menu.'
    },
    {
      question: 'Where do you source your ingredients from?',
      answer: 'We use locally sourced, organic ingredients to ensure freshness and quality.'
    },
    {
      question: 'Can I cancel or modify my order?',
      answer: 'Orders can be canceled or modified within 15 minutes of placing them by contacting our support team.'
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <>
    <header className="header">
    <div className="title-wrapper">
      <h1 className="main-title">Foodie's Food Craving</h1>
      <p className="tagline">From the taste of nature</p>
      <button onClick={() => navigate('/about')} className="small-nav-btn">About Us</button>
          <button onClick={() => navigate('/')} className="small-nav-btn">Home</button>
    </div>
  </header>
  {}
 
    <div className="faq-page">
      <h1>Frequently Asked Questions</h1>
      
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <div
              className={`faq-question ${activeIndex === index ? 'active' : ''}`}
              onClick={() => toggleAccordion(index)}
            >
              {faq.question}
              <span className={`arrow ${activeIndex === index ? 'active' : ''}`}>+</span>
            </div>
            <div className={`faq-answer ${activeIndex === index ? 'active' : ''}`}>
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
    <footer>© 2025 Foodie E-Commerce. All rights reserved.</footer>
    </>
  );
};

export default FaqPage;
