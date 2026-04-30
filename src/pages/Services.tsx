import React from "react";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";

const services = [
  {
    title: "Flight Booking",
    description:
      "From intimate gatherings to grand celebrations, we bring authentic Goan flavors to your events with customized menus and impeccable service.",
    image: "/travelwise/services/flightbooking.jpg",
  },
  {
    title: "Hotel Reservations",
    description:
      "Enjoy an exclusive dining experience in a private setting, perfect for family celebrations, corporate dinners, or romantic evenings.",
    image: "/travelwise/services/hotelbook.jpg",
  },
  {
    title: "Custom Tour Packages",
    description:
      "Craving your favorite dishes at home? Our fast and reliable delivery ensures hot, fresh meals at your doorstep.",
    image: "/travelwise/services/customtour.jpg",
  },
  {
    title: "Travel Insurance",
    description:
      "Host your special occasions with us. Our restaurant offers elegant spaces, curated menus, and warm hospitality for unforgettable events.",
    image: "/travelwise/services/travelinsurance.jpg",
  },
];

const Services: React.FC = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section
        className="relative h-[30vh] bg-sky-950 bg-center flex items-center justify-center text-center">
        <div className="bg-blue bg-opacity-60 absolute inset-0"></div>
        <div className="relative z-10 text-white px-6">
          <motion.h2
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Our Services
          </motion.h2>
          <p className="text-lg md:text-2xl max-w-2xl mx-auto">
            Beyond food, we create experiences worth remembering
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-yellow-700 text-center mb-10">
            What We Offer
          </h3>

          <div className="grid md:grid-cols-2 gap-10">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full md:w-1/3 h-56 object-cover"
                />
                <div className="p-6 flex-1">
                  <h4 className="text-2xl font-semibold mb-3 text-yellow-700">
                    {service.title}
                  </h4>
                  <p className="text-gray-700">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
     
    </div>
  );
};

export default Services;
