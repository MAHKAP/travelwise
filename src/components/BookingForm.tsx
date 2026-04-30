import React, { useState } from "react";

interface Props {
  basePrice: number;
}

const BookingForm: React.FC<Props> = ({ basePrice }) => {
  const [departureDate, setDepartureDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const totalTravellers = adults + children;
  const totalPrice = totalTravellers * basePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!departureDate || !name || !email) {
      alert("Please fill all required fields");
      return;
    }

    alert("Booking Submitted Successfully!");
  };

  return (
  <form
    onSubmit={handleSubmit}
    className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 space-y-4"
  >
    <h3 className="text-lg font-bold border-b pb-2">Book This Package</h3>

    <div className="grid grid-cols-1 gap-3">
      {/* Departure Date */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wider">
          Departure Date *
        </label>
        <input
          type="date"
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
          className="w-full border rounded-md p-1.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Traveller Selector - Streamlined */}
      <div className="bg-gray-50 p-3 rounded-lg space-y-2">
        <h4 className="text-xs font-semibold text-gray-600 uppercase">Travellers</h4>
        
        {[
          { label: "Adults", val: adults, set: setAdults, min: 1 },
          { label: "Children", val: children, set: setChildren, min: 0 },
          { label: "Rooms", val: rooms, set: setRooms, min: 1 }
        ].map((item) => (
          <div key={item.label} className="flex justify-between items-center">
            <span className="text-sm text-gray-700">{item.label}</span>
            <div className="flex items-center border bg-white rounded-md">
              <button
                type="button"
                onClick={() => item.set(Math.max(item.min, item.val - 1))}
                className="px-2 py-0.5 hover:bg-gray-100 text-gray-600 transition"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-medium">{item.val}</span>
              <button
                type="button"
                onClick={() => item.set(item.val + 1)}
                className="px-2 py-0.5 hover:bg-gray-100 text-gray-600 transition"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Info - Side by Side on Tablet+ */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Full Name *</label>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md p-1.5 text-sm outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase">Email *</label>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md p-1.5 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>
    </div>

    {/* Price Summary - High Contrast/Compact */}
    <div className="flex justify-between items-center pt-2 border-t">
      <span className="text-xs font-bold text-gray-500">{totalTravellers} Travellers</span>
      <span className="text-xl font-bold text-blue-700">₹{totalPrice.toLocaleString()}</span>
    </div>

    <button
      type="submit"
      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-lg font-bold transition-all shadow-md active:scale-95"
    >
      Confirm Booking
    </button>
  </form>
);

};

export default BookingForm;
