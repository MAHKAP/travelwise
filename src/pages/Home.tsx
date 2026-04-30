"use client";
import "swiper/css";

import { Button } from "@mui/material";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const destinations = [
    {
      name: "Maldives",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      name: "Switzerland",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
      name: "Dubai",
      image: "https://images.unsplash.com/photo-1518684079-3c830dcef090",
    },
    {
      name: "Bhutan",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada",
    },
    {
      name: "Thailand",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
  ];

const Home: React.FC = () => {
  return (
    <div className="font-sans text-gray-800">

      {/* ================= HERO SECTION ================= */}
      
      <section className="relative h-[90vh] flex items-center justify-center text-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/travelwise/GoaHero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>

        <div className="relative text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Explore The World With TravelWise
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Discover unforgettable destinations and exclusive travel experiences.
          </p>
          
          <Button
            component={RouterLink}
            to="/packages"
            variant="contained"
            color="secondary"
            size="large"
          >
            Book Your Trip
          </Button>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src="/travelwise/whyus.jpg" 
            alt="Travel"
            className="rounded-lg shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-bold mb-4">Why Choose TravelWise?</h2>
            <p className="mb-4 text-gray-600">
              We provide customized travel packages, best-in-class services,
              and unforgettable memories. From exotic beaches to mountain adventures,
              we cover destinations worldwide.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li>✔️ Affordable Tour Packages</li>
              <li>✔️ 24/7 Customer Support</li>
              <li>✔️ Experienced Travel Guides</li>
              <li>✔️ Easy & Secure Booking</li>
              <li>✔️ Transparency & Trust</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= DESTINATIONS SECTION ================= */}

      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Popular Destinations
        </h2>

        <div className="w-full">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={3}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {destinations.map((destination, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition duration-300">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-60 w-full object-cover"
                  />
                  <div className="p-4 text-center">
                    <h3 className="text-xl font-semibold">
                      {destination.name}
                    </h3>
                    <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition">
                      Explore
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="py-16 bg-gray-100 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center">
          {[
            "Flight Booking",
            "Hotel Reservation",
            "Custom Tour Packages",
            "Travel Insurance",
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-3">{service}</h3>
              <p className="text-gray-600">
                Reliable and hassle-free {service.toLowerCase()} services for
                your convenience.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-16 bg-blue-600 text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Ready For Your Next Adventure?
        </h2>
        <p className="mb-6">
          Contact us today and let TravelWise plan your dream vacation.
        </p>
        <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
          Contact Us
        </button>
      </section>

    </div>
  );
};

export default Home;
