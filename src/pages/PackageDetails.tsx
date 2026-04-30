import React, { useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { packages } from "../data/packages";
import ItineraryAccordion from "../components/ItineraryAccordion";
import BookingSidebar from "../components/BookingSidebar";

const PackageDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState("overview");

  // 1. Create refs for each section
  const overviewRef = useRef<HTMLDivElement>(null);
  const itineraryRef = useRef<HTMLDivElement>(null);
  const inclusionRef = useRef<HTMLDivElement>(null);

  const selectedPackage = packages.find((pkg) => pkg.id === id);

  if (!selectedPackage) {
    return <div className="p-20 text-center">Package Not Found</div>;
  }

  // 2. Function to handle smooth scrolling
  const scrollToSection = (tab: string) => {
    setActiveTab(tab);
    const targetRef = 
      tab === "overview" ? overviewRef : 
      tab === "itinerary" ? itineraryRef : 
      inclusionRef;

    targetRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <div className="relative h-[350px]">
        <img
          src={selectedPackage.image}
          alt={selectedPackage.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center px-10">
          <h1 className="text-4xl md:text-5xl text-white font-bold">
            {selectedPackage.title}
          </h1>
          <p className="text-white mt-3">
            {selectedPackage.location} • {selectedPackage.duration}
          </p>
          <div className="flex items-center mt-4 space-x-2">⭐⭐⭐⭐⭐
            <span className="text-white text-sm">(124 Reviews)</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 py-5 px-4">
        
        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* STICKY TABS */}
          <div className="sticky top-4 bg-white z-10 shadow-md rounded-lg p-2 flex space-x-6 border border-gray-100">
            {["overview", "itinerary", "inclusion"].map((tab) => (
              <button
                key={tab}
                onClick={() => scrollToSection(tab)}
                className={`capitalize pb-2 transition-all ${
                  activeTab === tab
                    ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-400"
                }`}
              >
                {tab === "itinerary" ? "Itinerary" : tab === "inclusion" ? "Inclusions" : "Overview"}
              </button>
            ))}
          </div>

          {/* OVERVIEW SECTION */}
          <div ref={overviewRef} className="bg-white p-3 rounded-lg shadow scroll-mt-24">
            <h2 className="text-2xl font-bold mb-2">Package Overview</h2>
            <p className="text-gray-700 leading-relaxed">{selectedPackage.description}</p>
            <div className="mt-3 grid md:grid-cols-2 gap-2">
              {selectedPackage.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-3 bg-gray-100 p-2 rounded">
                  <span>✔</span>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ITINERARY SECTION */}
            <div ref={itineraryRef} className="bg-white p-3 rounded-lg shadow scroll-mt-24">
              <h2 className="text-xl font-bold mb-6">Day Wise Itinerary</h2>

              {selectedPackage.itinerary.map((dayItem) => (
                <div
                  key={dayItem.day}
                  className="mb-6 border-l-4 border-blue-600 pl-4 relative"
                >
                  <div className="absolute -left-3 top-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm">
                    {dayItem.day}
                  </div>

                  <h3 className="font-semibold text-lg mb-2 ml-6">
                    Day {dayItem.day}: {dayItem.title}
                  </h3>

                  <p className="text-gray-600 ml-6">
                    {dayItem.description}
                  </p>
                </div>
              ))}
            </div>

          {/* INCLUSIONS SECTION */}
          <div ref={inclusionRef} className="bg-white p-3 rounded-lg shadow grid md:grid-cols-2 gap-8 scroll-mt-24">
            <div>
              <h3 className="text-xl font-bold text-green-600 mb-4">Inclusions</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✔ Hotel Stay</li>
                <li>✔ Breakfast & Dinner</li>
                <li>✔ Airport Transfers</li>
                <li>✔ Sightseeing Tours</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-red-600 mb-4">Exclusions</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✘ Airfare</li>
                <li>✘ Personal Expenses</li>
                <li>✘ Travel Insurance</li>
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <BookingSidebar price={selectedPackage.price} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;