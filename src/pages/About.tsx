import React from "react";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Aarav Sharma",
    role: "Founder & CEO",
    image: "/travelwise/team/team1.jpg",
  },
  {
    name: "Pravin Deshmukh",
    role: "Head of Operations",
    image: "/travelwise/team/team3.jpg",
  },
  {
    name: "Rohan Mehta",
    role: "Travel Consultant",
    image: "/travelwise/team/team5.jpg",
  },
  {
    name: "Sneha Patil",
    role: "Customer Experience Manager",
    image: "/travelwise/team/team4.jpg",
  },
];

// Values
const values = [
  {
    title: "Customer First",
    description:
      "Putting travelers first in every decision. Focus on understanding needs, preferences, and budget to create personalized experiences.",
    icon: "👤",
  },{
    title: "Trust & Transparency",
    description:
      "No hidden costs, clear communication, and honest advice. Customers should feel safe trusting you with their trips.",
    icon: "🤝",
  },
  {
    title: "Sustainable Travel",
    description:
      "Promoting eco-friendly tourism and respecting local cultures and communities. We believe in responsible travel that benefits both travelers and destinations.",
    icon: "🌱",
  },
  {
    title: "Expert Guidance",
    description:
      "Providing knowledgeable recommendations on destinations, visas, itineraries, and travel tips. Position yourself as a travel expert, not just a booking agent.",
    icon: "✨",
  },
];

const About: React.FC = () => {
  return (
    <div className="font-sans text-gray-800">

      {/* Hero Section */}
      <section className="relative h-[30vh] flex items-center justify-center text-center bg-sky-950 bg-center">
        <div className="absolute inset-0 bg-blue bg-opacity-60"></div>
        <div className="relative z-10 text-white px-6">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            About Us
          </motion.h2>
          <p className="text-lg md:text-2xl max-w-2xl mx-auto">
            Turning travel dreams into unforgettable journeys since 2019.
          </p>
        </div>
      </section>

      {/* ================= BUSINESS STORY ================= */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src="/travelwise/about.jpg"
            alt="Travel Story"
            className="rounded-lg shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              TravelWise was founded with a simple mission — to make travel
              accessible, affordable, and unforgettable. What started as a small
              local agency has grown into a trusted travel partner for thousands
              of happy travelers.
            </p>
            <p className="text-gray-600">
              Over the years, we’ve curated customized experiences across the globe,
              ensuring each trip is tailored to our clients' dreams and budgets.
              From serene beaches to thrilling mountain expeditions, TravelWise
              is your companion for every adventure.
            </p>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="py-16 px-6 md:px-20">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              🧭 Our Mission
            </h3>
            <p className="text-gray-600">
              To provide exceptional travel services that create lifelong
              memories, ensuring comfort, safety, and value for money.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              🌍 Our Vision
            </h3>
            <p className="text-gray-600">
              To become a globally recognized travel brand known for innovation,
              customer satisfaction, and sustainable tourism practices.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-16 bg-gray-100 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TEAM SECTION ================= */}
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Meet Our Team
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden text-center hover:scale-105 transition duration-300"
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-60 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-16 bg-blue-600 text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Plan Your Next Journey
        </h2>
        <p className="mb-6">
          Experience the world with TravelWise — where every trip tells a story.
        </p>
        <RouterLink
                  to="/contact"
                  className="inline-block px-6 py-3 bg-white text-yellow-700 font-semibold rounded-full hover:bg-gray-100 transition"
                >
                  Contact Us
                </RouterLink>
      </section>
    </div>
  );
};

export default About;
