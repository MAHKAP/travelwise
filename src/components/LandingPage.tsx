import React, { useState } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import { Link as RouterLink } from "react-router-dom";
import { Button } from "@mui/material";

// Sample Dishes
const dishes = [
  { image: "/travelwise/dishes/dish1.jpeg", title: "Goan Fish Curry" },
  { image: "/travelwise/dishes/dish2.jpeg", title: "Prawns Rava Fry" },
  { image: "/travelwise/dishes/dish3.jpeg", title: "Chicken Xacuti" },
  { image: "/travelwise/dishes/dish4.jpeg", title: "Bebinca Dessert" },
];

// Testimonials
const testimonials = [
  { text: "Best seafood in Goa! Authentic flavors and great ambiance.", author: "Ananya" },
  { text: "Loved the Goan thali. Perfectly cooked and fresh!", author: "Rahul" },
  { text: "A must-visit restaurant in Goa. Amazing service.", author: "Priya" },
  { text: "A must-visit restaurant in Goa. Amazing service.", author: "Mohan" },
];

// Menu Data
const menu = {
  Starters: [
    { name: "Goan Prawns Rissóis", price: "₹350" },
    { name: "Veg Spring Rolls", price: "₹250" },
    { name: "Chicken Cafreal Bites", price: "₹400" },
  ],
  "Main Course": [
    { name: "Fish Curry Rice", price: "₹450" },
    { name: "Chicken Xacuti", price: "₹500" },
    { name: "Paneer Tikka Masala", price: "₹420" },
  ],
  Desserts: [
    { name: "Bebinca (Goan Dessert)", price: "₹300" },
    { name: "Serradura", price: "₹280" },
    { name: "Chocolate Mousse", price: "₹250" },
  ],
  Drinks: [
    { name: "Feni Cocktail", price: "₹350" },
    { name: "Fresh Lime Soda", price: "₹150" },
    { name: "Goan Craft Beer", price: "₹400" },
  ],
};

const RestaurantLandingPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<keyof typeof menu>("Starters");

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/travelwise/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10 text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            Taste the Flavors of Goa
          </motion.h1>
          <p className="text-lg md:text-2xl mb-6">
            Authentic Goan Cuisine with a Modern Twist
          </p>
          <Button
            component={RouterLink}
            to="/reservetable"
            variant="contained"
            color="secondary"
            size="large"
          >
            Book a Table
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 md:flex items-center gap-10">
          <img
            src="/travelwise/home2.jpg"
            alt="About Restaurant"
            className="rounded-lg shadow-md md:w-1/2"
          />
          <div className="mt-6 md:mt-0 md:w-1/2">
            <h3 className="text-3xl font-bold text-yellow-700 mb-4">
              Welcome to Our Restaurant
            </h3>
            <p className="text-gray-700 mb-4">
              Experience authentic Goan seafood, spices, and flavors crafted by
              our expert chefs. We combine traditional recipes with modern
              dining experiences to make your meal memorable.
            </p>
            <p className="text-gray-700">
              Located in the heart of Goa, our restaurant offers a cozy
              atmosphere, perfect for family dinners, date nights, and special
              occasions.
            </p>
          </div>
        </div>
      </section>

      {/* Signature Dishes Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-yellow-700 mb-10">
            Our Signature Dishes
          </h3>
          <Slider
            infinite
            autoplay
            autoplaySpeed={0}
            speed={3000}
            cssEase="linear"
            slidesToShow={3}
            slidesToScroll={1}
            arrows={false}
            pauseOnHover
            responsive={[
              { breakpoint: 1024, settings: { slidesToShow: 2 } },
              { breakpoint: 640, settings: { slidesToShow: 1 } },
            ]}
          >
            {dishes.map((dish, i) => (
              <div key={i} className="px-4">
                <div className="rounded-lg shadow-lg overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-full h-64 object-cover"
                  />
                  <h4 className="mt-2 font-semibold text-gray-800">
                    {dish.title}
                  </h4>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-200" >
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-yellow-700 mb-10">
            What Our Guests Say
          </h3>
          <Slider
            dots
            infinite
            autoplay
            autoplaySpeed={3000}
            slidesToShow={3}
            slidesToScroll={1}
            responsive={[
              { breakpoint: 768, settings: { slidesToShow: 1 } },
            ]}
          >
            {testimonials.map((t, i) => (
              <div key={i} className="px-4">
                <div className="bg-white shadow-md rounded-lg p-6">
                  <p className="italic text-gray-700">“{t.text}”</p>
                  <h5 className="mt-4 font-semibold text-gray-900">
                    – {t.author}
                  </h5>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 bg-yellow-700 text-white text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-4"
        >
          Ready to Experience Goa’s Flavors?
        </motion.h3>
        <RouterLink
          to="/reservetable"
          className="inline-block px-6 py-3 bg-white text-yellow-700 font-semibold rounded-full hover:bg-gray-100 transition"
        >
          Reserve Now
        </RouterLink>
      </section>      
    </div>
  );
};

export default RestaurantLandingPage;
