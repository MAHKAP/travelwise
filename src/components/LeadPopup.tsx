import React, { useEffect, useState } from "react";

const LeadPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  // Optional: Reopen after 60 sec if closed
  const handleClose = () => {
    setIsOpen(false);
/*
    setTimeout(() => {
      setIsOpen(true);
    }, 60000); // reopen after 1 min
    */
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-60 z-10"
        onClick={handleClose}
      />

      {/* Popup Container */}
      <div className="relative z-20 w-[35%] max-w-3xl h-[500px] rounded-xl overflow-hidden shadow-2xl">

        {/* HEADER (40%) */}
        <div
          className="h-[40%] bg-cover bg-center relative"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50" />

          {/* Header Content */}
          <div className="relative z-10 h-full flex flex-col justify-center px-6 text-white">
            <h2 className="text-2xl font-bold">
              TravelWise Holidays
            </h2>
            <p className="text-lg">
              Get Instant Quotes with Discount Offer
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-30 bg-black bg-opacity-50 text-white rounded-full w-8 h-8 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* BODY (60%) */}
        <div className="h-[60%] bg-white p-6 flex flex-col justify-between">

          <div className="space-y-4">

            {/* Row 1 */}
            <div className="grid md:grid-cols-1 ">
              <input
                type="text"
                placeholder="Your Name *"
                className="p-3 border rounded-lg w-[90%] focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid md:grid-cols-1">
              <input
                type="text"
                placeholder="Your Mobile Number *"
                className="p-3 border rounded-lg w-[90%] focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Destination */}
            <select className="p-3 border rounded-lg w-[90%]">
              <option>Select Destination</option>
              <option>Goa</option>
              <option>Maldives</option>
              <option>Dubai</option>
              <option>Bhutan</option>
              <option>Thailand</option>
            </select>
            
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold">
              Request Callback
            </button>

            <p className="text-sm text-gray-500">
              🔒 Your data is secure & safe
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LeadPopup;